
import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

async def check_db():
    load_dotenv("c:/Users/balasakthi/Downloads/Finall year project froend/Finall year project froend/backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    
    dbs = await client.list_database_names()
    target_email = "kathirvelmurugesan1@gmail.com"
    
    for db_name in dbs:
        db = client[db_name]
        cols = await db.list_collection_names()
        for col_name in cols:
            user = await db[col_name].find_one({"email": target_email})
            if user:
                print(f"Found user in {db_name}.{col_name}: {user}")

if __name__ == "__main__":
    asyncio.run(check_db())
