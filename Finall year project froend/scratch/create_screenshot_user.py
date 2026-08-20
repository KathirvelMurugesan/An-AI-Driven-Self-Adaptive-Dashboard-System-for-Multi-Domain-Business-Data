import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import bcrypt
from datetime import datetime

async def create_screenshot_user():
    load_dotenv("c:/Users/balasakthi/Downloads/Finall year project froend/Finall year project froend/backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    db = client["test"]
    
    email = "kathir526kk@gmail.com"
    password = "password" # Temporary password
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    user_data = {
        "ownerName": "Kathir",
        "companyName": "KK enterprises",
        "phoneNumber": "9876543210",
        "email": email,
        "password": hashed_password,
        "role": "Admin",
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow()
    }
    
    # Check if exists first
    existing = await db["UserRegister"].find_one({"email": email})
    if existing:
        print(f"User {email} already exists. Updating password...")
        await db["UserRegister"].update_one({"email": email}, {"$set": {"password": hashed_password}})
    else:
        result = await db["UserRegister"].insert_one(user_data)
        print(f"Created user {email} with ID: {result.inserted_id}")
    
    # For compatibility with potential other collections
    await db["userregisters"].update_one({"email": email}, {"$set": user_data}, upsert=True)
    print("Database updated.")

if __name__ == "__main__":
    asyncio.run(create_screenshot_user())
