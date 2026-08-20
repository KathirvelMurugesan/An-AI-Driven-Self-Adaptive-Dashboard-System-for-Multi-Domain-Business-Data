import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check():
    uri = 'mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0'
    client = AsyncIOMotorClient(uri)
    db = client['final-Cluster0']
    
    names = await db.list_collection_names()
    print("Collections:", names)

if __name__ == "__main__":
    asyncio.run(check())
