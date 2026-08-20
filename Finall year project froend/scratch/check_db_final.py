
import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

async def check_db():
    load_dotenv("c:/Users/balasakthi/Downloads/Finall year project froend/Finall year project froend/backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    
    db = client["final-Cluster0"]
    cols = await db.list_collection_names()
    print(f"Collections in 'final-Cluster0': {cols}")
    
    for col_name in cols:
        if "user" in col_name.lower():
            users = await db[col_name].find().to_list(10)
            print(f"Users in 'final-Cluster0.{col_name}':")
            for u in users:
                print(f"  - {u}")

if __name__ == "__main__":
    asyncio.run(check_db())
