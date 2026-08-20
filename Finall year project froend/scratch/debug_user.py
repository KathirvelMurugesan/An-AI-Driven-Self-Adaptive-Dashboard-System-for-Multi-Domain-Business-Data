import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

async def check_user():
    load_dotenv("c:/Users/balasakthi/Downloads/Finall year project froend/Finall year project froend/backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    db = client["test"]
    
    email = "kathir526kk@gmail.com"
    user = await db["UserRegister"].find_one({"email": email})
    if user:
        print(f"Found user: {repr(user)}")
    else:
        print(f"User {email} NOT FOUND")
        # Try finding any user to see what's there
        async for u in db["UserRegister"].find():
            print(f"Existing user: {repr(u['email'])}")

if __name__ == "__main__":
    asyncio.run(check_user())
