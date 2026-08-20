import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

async def check_user():
    load_dotenv("backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    db = client['final-Cluster0']
    
    target_email = "kathirvelmurugesan1@gmail.com"
    user = await db['UserRegister'].find_one({"email": target_email})
    print(f"\nTarget user {target_email} in UserRegister: {user}")

    users = await db['UserRegister'].find().to_list(length=100)
    print(f"\nAll users in final-Cluster0.UserRegister ({len(users)}):")
    for u in users:
        print(f"- {u.get('email')} (Phone: {u.get('phoneNumber')})")
    
    if not user:
        # Check other collections in final-Cluster0
        cols = await db.list_collection_names()
        for col in cols:
            u = await db[col].find_one({"email": "kathirvelmurugesan1@gmail.com"})
            if u:
                print(f"Found in {col}: {u}")

if __name__ == "__main__":
    asyncio.run(check_user())
