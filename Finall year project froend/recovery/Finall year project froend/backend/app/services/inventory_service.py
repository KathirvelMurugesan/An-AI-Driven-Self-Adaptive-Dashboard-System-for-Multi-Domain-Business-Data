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
        result = await db["Inventory"].insert_one(inventory_to_insert)
        inventory_to_insert["_id"] = str(result.inserted_id)
        inventory_to_insert["user_id"] = str(inventory_to_insert["user_id"])
        return inventory_to_insert
    except DuplicateKeyError:
        raise HTTPException(status_code=400, detail="Inventory item with this code or sku already exists")

async def get_inventory(user_id: str) -> List[dict]:
    db = get_db()
    cursor = db["Inventory"].find({"user_id": ObjectId(user_id)})
    items = await cursor.to_list(length=1000)
    
    for item in items:
        item["_id"] = str(item["_id"])
        item["user_id"] = str(item["user_id"])
        
    return items

async def get_inventory_by_id(inventory_id: str, user_id: str) -> dict:
    db = get_db()
    item = await db["Inventory"].find_one({"_id": ObjectId(inventory_id), "user_id": ObjectId(user_id)})
    if not item:
        raise HTTPException(status_code=404, detail="Inventory item not found")
        
    item["_id"] = str(item["_id"])
    item["user_id"] = str(item["user_id"])
    return item

async def update_inventory_quantity(inventory_id: str, quantity_change: int, user_id: str):
    db = get_db()
    result = await db["Inventory"].update_one(
        {"_id": ObjectId(inventory_id), "user_id": ObjectId(user_id)},
        {"$inc": {"quantity": quantity_change}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=400, detail="Could not update inventory quantity")
    return True
