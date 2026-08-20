
import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

async def check_users():
    load_dotenv("c:/Users/balasakthi/Downloads/Finall year project froend/Finall year project froend/backend/.env")
    uri = os.getenv("MONGO_URI")
    db_name = os.getenv("MONGO_DB")
    print(f"Connecting to URI: {uri}")
    print(f"Using Database: {db_name}")
    
    client = AsyncIOMotorClient(uri)
    db = client[db_name]
    
    collections = await db.list_collection_names()
    print(f"Collections in {db_name}: {collections}")
    
    if "UserRegister" in collections:
        users = await db["UserRegister"].find({}).to_list(length=100)
        print(f"\nUsers found in UserRegister ({len(users)}):")
        for user in users:
            print(f"Email: {user.get('email')}, Role: {user.get('role')}, Name: {user.get('ownerName')}")
    else:
        print("\n'UserRegister' collection not found.")

if __name__ == "__main__":
    asyncio.run(check_users())
