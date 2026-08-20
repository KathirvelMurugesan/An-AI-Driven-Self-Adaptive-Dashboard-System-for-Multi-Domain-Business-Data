import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

async def list_users():
    load_dotenv("c:/Users/balasakthi/Downloads/Finall year project froend/Finall year project froend/backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    
    # Get database name from URI or use default
    # Looking at the earlier logs, it connected to 'test' but let's check all
    dbs = await client.list_database_names()
    print(f"Databases: {dbs}")
    
    for db_name in dbs:
        db = client[db_name]
        if "UserRegister" in await db.list_collection_names():
            print(f"\nUsers in {db_name}.UserRegister:")
            async for user in db["UserRegister"].find({}, {"email": 1, "username": 1, "phoneNumber": 1}):
                print(f"- Email: {user.get('email')}, Username: {user.get('username')}, Phone: {user.get('phoneNumber')}")

if __name__ == "__main__":
    asyncio.run(list_users())
