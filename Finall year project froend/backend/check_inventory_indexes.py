import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def run():
    client = AsyncIOMotorClient("mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0")
    db = client['final-Cluster0']
    
    indexes = await db['inventory'].index_information()
    print("Indexes on inventory collection:")
    for name, info in indexes.items():
        print(f"Name: {name}, Info: {info}")

if __name__ == '__main__':
    asyncio.run(run())
