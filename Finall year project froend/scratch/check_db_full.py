import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check_db():
    uri = "mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0"
    client = AsyncIOMotorClient(uri)
    db = client["final-Cluster0"]
    
    collections = await db.list_collection_names()
    print(f"Available Collections: {collections}")
    
    for col in collections:
        count = await db[col].count_documents({})
        print(f"Collection '{col}' has {count} documents")
        if count > 0:
            sample = await db[col].find_one()
            print(f"Sample from '{col}': {sample}\n")

if __name__ == "__main__":
    asyncio.run(check_db())
