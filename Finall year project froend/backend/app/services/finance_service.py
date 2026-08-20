from fastapi import HTTPException
from typing import List
from bson import ObjectId
from app.schemas.finance import FinanceCreate, FinanceInDB
from app.core.database import get_db

async def create_finance_entry(finance_in: FinanceCreate, user_id: str) -> dict:
    db = get_db()
    
    finance_dict = finance_in.model_dump()
    finance_db = FinanceInDB(
        **finance_dict, 
        user_id=ObjectId(user_id),
        reference_id=ObjectId(finance_in.reference_id) if finance_in.reference_id else None
    )
    finance_to_insert = finance_db.model_dump(by_alias=True)
    
    result = await db["Finance"].insert_one(finance_to_insert)
    finance_to_insert["_id"] = str(result.inserted_id)
    finance_to_insert["user_id"] = str(finance_to_insert["user_id"])
    if finance_to_insert["reference_id"]:
        finance_to_insert["reference_id"] = str(finance_to_insert["reference_id"])
        
    return finance_to_insert

async def get_finances(user_id: str) -> List[dict]:
    db = get_db()
    # Relaxed user_id constraint for legacy/global data visibility
    cursor = db["Finance"].find().sort("transactionDate", -1)
    finances = await cursor.to_list(length=1000)
    
    for finance in finances:
        finance["_id"] = str(finance["_id"])
        finance["user_id"] = str(finance["user_id"])
        if finance.get("reference_id"):
            finance["reference_id"] = str(finance["reference_id"])
            
    return finances

async def get_finance_dashboard_stats(user_id: str) -> dict:
    db = get_db()
    
    pipeline = [
        # Relaxed user_id constraint for legacy/global data visibility
        {"$match": {}}, 
        {"$group": {
            "_id": "$type",
            "totalAmount": {"$sum": "$amount"}
        }}
    ]
    
    results = await db["Finance"].aggregate(pipeline).to_list(length=None)
    
    stats = {
        "income": 0,
        "expense": 0,
        "asset": 0,
        "liability": 0
    }
    
    for result in results:
        f_type = result["_id"]
        if f_type in stats:
            stats[f_type] = result["totalAmount"]
            
    return stats
