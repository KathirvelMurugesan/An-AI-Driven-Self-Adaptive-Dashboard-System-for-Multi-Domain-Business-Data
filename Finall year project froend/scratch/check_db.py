import asyncio
import motor.motor_asyncio
import os

async def check_db():
    # Use the connection string from the backend if possible, 
    # but I'll assume default localhost for now.
    client = motor.motor_asyncio.AsyncIOMotorClient("mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0")
    db = client["final-Cluster0"] 
    
    collections = await db.list_collection_names()
    print(f"Collections: {collections}")
    
    for coll_name in collections:
        count = await db[coll_name].count_documents({})
        print(f"Collection '{coll_name}' has {count} documents.")
        if count > 0:
            doc = await db[coll_name].find_one()
            print(f"Sample doc from {coll_name}: {doc}")

if __name__ == "__main__":
    asyncio.run(check_db())
