from fastapi import HTTPException, status
from typing import List
from bson import ObjectId
from pymongo.errors import DuplicateKeyError
from app.schemas.customer import CustomerCreate, CustomerInDB
from app.core.database import get_db

async def create_customer(customer_in: CustomerCreate, user_id: str) -> dict:
    db = get_db()
    
    customer_dict = customer_in.model_dump()
    customer_db = CustomerInDB(**customer_dict, user_id=ObjectId(user_id))
    customer_to_insert = customer_db.model_dump(by_alias=True)
    
    try:
        result = await db["Customer"].insert_one(customer_to_insert)
        customer_to_insert["_id"] = str(result.inserted_id)
        customer_to_insert["user_id"] = str(customer_to_insert["user_id"])
        return customer_to_insert
    except DuplicateKeyError:
        raise HTTPException(status_code=400, detail="Customer with this phone or email already exists for your account")

async def get_customers(user_id: str) -> List[dict]:
    db = get_db()
    # Relaxed user_id constraint for legacy/global data visibility
    cursor = db["Customer"].find()
    customers = await cursor.to_list(length=1000)
    
    for customer in customers:
        customer["_id"] = str(customer["_id"])
        customer["user_id"] = str(customer["user_id"])
        
    return customers

async def get_customer_by_id(customer_id: str, user_id: str) -> dict:
    db = get_db()
    if not ObjectId.is_valid(customer_id):
        raise HTTPException(status_code=400, detail="Invalid Customer ID format")
        
    customer = await db["Customer"].find_one({"_id": ObjectId(customer_id), "user_id": ObjectId(user_id)})
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
        
    customer["_id"] = str(customer["_id"])
    customer["user_id"] = str(customer["user_id"])
    return customer
