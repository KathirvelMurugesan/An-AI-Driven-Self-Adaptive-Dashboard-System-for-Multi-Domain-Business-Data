from fastapi import HTTPException
from typing import List
from bson import ObjectId
from pymongo.errors import DuplicateKeyError
from app.schemas.inventory import InventoryCreate, InventoryInDB
from app.core.database import get_db

async def create_inventory(inventory_in: InventoryCreate, user_id: str) -> dict:
    db = get_db()
    
    inventory_dict = inventory_in.model_dump()
    inventory_db = InventoryInDB(**inventory_dict, user_id=ObjectId(user_id))
    inventory_to_insert = inventory_db.model_dump(by_alias=True)
    
    try:
        result = await db["inventory"].insert_one(inventory_to_insert)
        inventory_to_insert["_id"] = str(result.inserted_id)
        inventory_to_insert["user_id"] = str(inventory_to_insert["user_id"])
        return inventory_to_insert
    except DuplicateKeyError:
        raise HTTPException(status_code=400, detail="Inventory item with this code or sku already exists")

async def get_inventory() -> List[dict]:
    db = get_db()
    cursor = db["inventory"].find()
    items = await cursor.to_list(length=1000)
    
    for item in items:
        item["_id"] = str(item["_id"])
        if "user_id" in item:
            item["user_id"] = str(item["user_id"])
        
    return items

async def get_inventory_by_id(inventory_id: str, user_id: str) -> dict:
    db = get_db()
    if not ObjectId.is_valid(inventory_id):
        raise HTTPException(status_code=400, detail="Invalid Inventory ID format")
        
    item = await db["inventory"].find_one({"_id": ObjectId(inventory_id), "user_id": ObjectId(user_id)})
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
        
    item["_id"] = str(item["_id"])
    item["user_id"] = str(item["user_id"])
    return item

async def update_inventory_quantity(inventory_id: str, quantity_change: int, user_id: str):
    db = get_db()
    if not ObjectId.is_valid(inventory_id):
        raise HTTPException(status_code=400, detail="Invalid Inventory ID format for update")
        
    result = await db["inventory"].update_one(
        {"_id": ObjectId(inventory_id), "user_id": ObjectId(user_id)},
        {"$inc": {"quantity": quantity_change}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=400, detail="Could not update inventory quantity")
    return True

async def get_turnover_stats() -> dict:
    db = get_db()
    
    # 1. Get total inventory value using aggregation
    inv_pipeline = [
        {
            "$project": {
                "totalValue": {
                    "$multiply": [
                        {"$toDouble": {"$ifNull": ["$quantity", 0]}},
                        {"$toDouble": {"$ifNull": ["$purchasePrice", 0]}}
                    ]
                }
            }
        },
        {
            "$group": {
                "_id": None,
                "totalValueSum": {"$sum": "$totalValue"},
                "count": {"$sum": 1}
            }
        }
    ]
    
    inv_agg = await db["inventory"].aggregate(inv_pipeline).to_list(length=1)
    total_inventory_value = inv_agg[0]["totalValueSum"] if inv_agg else 0
    item_count = inv_agg[0]["count"] if inv_agg else 0
    
    # 2. Get COGS from sales using aggregation
    sales_pipeline = [
        {
            "$project": {
                "cogs": {
                    "$ifNull": [
                        {"$toDouble": "$costPrice"},
                        {"$multiply": [{"$toDouble": {"$ifNull": ["$totalAmount", 0]}}, 0.7]}
                    ]
                }
            }
        },
        {
            "$group": {
                "_id": None,
                "totalCogsSum": {"$sum": "$cogs"},
                "count": {"$sum": 1}
            }
        }
    ]
    
    sales_agg = await db["sales"].aggregate(sales_pipeline).to_list(length=1)
    total_cogs = sales_agg[0]["totalCogsSum"] if sales_agg else 0
    sales_count = sales_agg[0]["count"] if sales_agg else 0
    
    turnover_rate = (total_cogs / total_inventory_value) if total_inventory_value > 0 else 0
    
    return {
        "totalInventoryValue": round(total_inventory_value, 2),
        "totalCOGS": round(total_cogs, 2),
        "turnoverRate": round(turnover_rate, 2),
        "itemCount": item_count,
        "salesCount": sales_count
    }

def parseFloat(val):
    try:
        return float(val)
    except:
        return 0.0
