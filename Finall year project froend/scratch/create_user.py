
import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from passlib.context import CryptContext
from datetime import datetime

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def create_user():
    load_dotenv("c:/Users/balasakthi/Downloads/Finall year project froend/Finall year project froend/backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    db = client["test"]
    
    email = "kathirvelmurugesan1@gmail.com"
    password = "password"
    hashed_password = pwd_context.hash(password)
    
    user_data = {
        "ownerName": "Kathirvel",
        "companyName": "KK enterprises",
        "phoneNumber": "1234567890",
        "email": email,
        "password": hashed_password,
        "role": "Admin",
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow()
    }
    
    # Insert into UserRegister (case sensitive, as used in backend code)
    result = await db["UserRegister"].insert_one(user_data)
    print(f"Created user in test.UserRegister with ID: {result.inserted_id}")
    
    # Also insert into userregisters (case insensitive, plural - as seen in DB)
    user_data["_id"] = result.inserted_id
    try:
        await db["userregisters"].insert_one(user_data)
        print("Also created user in test.userregisters for compatibility")
    except Exception as e:
        print(f"Note: Could not insert into userregisters: {e}")

if __name__ == "__main__":
    asyncio.run(create_user())
