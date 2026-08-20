from fastapi import HTTPException
from typing import List
from bson import ObjectId
from app.schemas.sales import SaleCreate, SaleInDB
from app.core.database import get_db
from app.services.inventory_service import get_inventory_by_id, update_inventory_quantity
from app.services.customer_service import get_customer_by_id

# We need a way to emulate mongoose-sequence. A simple sequence collection works.
async def get_next_sales_id(db) -> int:
    counter = await db["counters"].find_one_and_update(
        {"_id": "salesId"},
        {"$inc": {"seq": 1}},
        upsert=True,
        return_document=True
    )
    return counter["seq"]

async def create_sale(sale_in: SaleCreate, user_id: str) -> dict:
    db = get_db()
    
    # Validate Customer exists
    customer = await get_customer_by_id(sale_in.customerId, user_id)
    
    # Validate Inventory exists and has enough quantity
    inventory = await get_inventory_by_id(sale_in.inventoryId, user_id)
    if inventory["quantity"] < sale_in.quantitySold:
        raise HTTPException(status_code=400, detail=f"Not enough inventory. Available: {inventory['quantity']}")
        
    # Generate next sales ID
    next_sales_id = await get_next_sales_id(db)
    
    sale_dict = sale_in.model_dump()
    sale_db = SaleInDB(
        **sale_dict, 
        user_id=ObjectId(user_id),
        salesId=next_sales_id,
        customerId=ObjectId(sale_in.customerId),
        inventoryId=ObjectId(sale_in.inventoryId)
    )
    sale_to_insert = sale_db.model_dump(by_alias=True)
    
    # 1. Insert Sale
    result = await db["sales"].insert_one(sale_to_insert)
    sale_to_insert["_id"] = str(result.inserted_id)
    
    # 2. Update Inventory
    await update_inventory_quantity(sale_in.inventoryId, -sale_in.quantitySold, user_id)
    
    # 3. Update Customer stats
    await db["Customer"].update_one(
        {"_id": ObjectId(sale_in.customerId)},
        {
            "$inc": {"purchaseCount": 1, "totalSpent": sale_to_insert["totalAmount"]},
            "$set": {"lastPurchaseDate": sale_to_insert["dateOfPurchase"]}
        }
    )
    
    # 4. Create Finance Entry (Income)
    finance_entry = {
        "user_id": ObjectId(user_id),
        "type": "income",
        "category": "Sales Revenue",
        "amount": sale_to_insert["totalAmount"],
        "reference_id": ObjectId(sale_to_insert["_id"]),
        "description": f"Sale #{next_sales_id} - {sale_in.productName}",
        "transactionDate": sale_to_insert["dateOfPurchase"],
        "createdAt": sale_to_insert["createdAt"],
        "updatedAt": sale_to_insert["updatedAt"]
    }
    await db["Finance"].insert_one(finance_entry)
    
    sale_to_insert["user_id"] = str(sale_to_insert["user_id"])
    sale_to_insert["customerId"] = str(sale_to_insert["customerId"])
    sale_to_insert["inventoryId"] = str(sale_to_insert["inventoryId"])
    
    return sale_to_insert

async def get_sales(user_id: str) -> List[dict]:
    db = get_db()
    
    # Usually you'd aggregate or populate customer/inventory details here. 
    # Relaxed the user_id constraint so manual raw imports (from MongoDB directly) show correctly.
    cursor = db["sales"].find().sort("dateOfPurchase", -1)
    sales = await cursor.to_list(length=1000)
    
    for sale in sales:
        sale["_id"] = str(sale["_id"])
        if "user_id" in sale: sale["user_id"] = str(sale["user_id"])
        if "customerId" in sale: sale["customerId"] = str(sale["customerId"])
        if "inventoryId" in sale: sale["inventoryId"] = str(sale["inventoryId"])
        
    return sales
