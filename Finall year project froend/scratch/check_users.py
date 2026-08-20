import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check_users():
    uri = "mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0"
    client = AsyncIOMotorClient(uri)
    db = client["final-Cluster0"]
    
    print("\n--- Users Collection ---")
    users = await db["users"].find().to_list(length=10)
    for u in users:
        print(f"Username: {u.get('username')}, Email: {u.get('email')}")

    print("\n--- Admin Collection ---")
    admins = await db["Admin"].find().to_list(length=10)
    for a in admins:
        print(f"Username: {a.get('username')}, Email: {a.get('email')}")

if __name__ == "__main__":
    asyncio.run(check_users())
