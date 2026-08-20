import asyncio
from app.core.database import connect_to_mongo, get_db
from app.core.config import settings
from motor.motor_asyncio import AsyncIOMotorClient

async def check():
    client = AsyncIOMotorClient(settings.MONGO_URI)
    db = client[settings.MONGO_DB]
    user = await db['UserRegister'].find_one({'ownerName': 'kathirvel'})
    if user:
        print(f"User: {user.get('ownerName')}")
        print(f"Role: {user.get('role')}")
        print(f"Allocated Dashboards: {user.get('allocated_dashboards')}")
    else:
        print("User not found")

if __name__ == '__main__':
    asyncio.run(check())
