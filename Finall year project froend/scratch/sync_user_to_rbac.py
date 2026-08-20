import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import bcrypt

async def sync_user():
    load_dotenv("backend/.env")
    uri = os.getenv("MONGO_URI")
    client = AsyncIOMotorClient(uri)
    db = client['final-Cluster0']
    
    email = "kathirvelmurugesan1@gmail.com"
    password_plain = "admin123"
    
    # 1. Get from 'users'
    old_user = await db['users'].find_one({"email": email})
    if not old_user:
        print("User not found in 'users' collection.")
        return

    # 2. Prepare for 'UserRegister'
    new_user = {
        "ownerName": old_user.get("ownerName", "Kathirvel"),
        "companyName": old_user.get("companyName", "KK enterprises"),
        "phoneNumber": old_user.get("phoneNumber", "1234567890"),
        "email": email,
        "password": old_user.get("password"),
        "role": "Admin",
        "createdAt": old_user.get("createdAt"),
        "updatedAt": old_user.get("updatedAt")
    }
    
    new_pass_hash = bcrypt.hashpw(password_plain.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    # 3. Check if already in UserRegister
    existing = await db['UserRegister'].find_one({"email": email})
    if existing:
        print(f"User {email} already in UserRegister. Updating password to '{password_plain}'.")
        await db['UserRegister'].update_one({"email": email}, {"$set": {"password": new_pass_hash}})
    else:
        print(f"Adding {email} to UserRegister with password '{password_plain}'.")
        new_user["password"] = new_pass_hash
        await db['UserRegister'].insert_one(new_user)
        
    print("Sync complete.")

if __name__ == "__main__":
    asyncio.run(sync_user())
