import asyncio
import os
import sys

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), "backend"))

from app.core.database import get_db, connect_to_mongo

async def check_payment_methods():
    await connect_to_mongo()
    db = get_db()
    pipeline = [
        {
            "$group": {
                "_id": "$paymentMethod",
                "count": {"$sum": 1},
                "total": {"$sum": "$totalAmount"}
            }
        }
    ]
    cursor = db["sales"].aggregate(pipeline)
    print("Payment Method Aggregation from DB:")
    async for doc in cursor:
        print(doc)
    
    # Also check all records to see if they are duplicates
    print("\nAll records (Place/Region):")
    cursor = db["sales"].find()
    async for doc in cursor:
        print(f"ID: {doc['_id']}, Place: {doc.get('place')}, Region: {doc.get('region')}, Amount: {doc.get('totalAmount')}")

if __name__ == "__main__":
    asyncio.run(check_payment_methods())
