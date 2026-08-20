import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check():
    uri = 'mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0'
    client = AsyncIOMotorClient(uri)
    db = client['final-Cluster0']
    
    docs = await db['sales'].find().to_list(length=1000)
    for i, doc in enumerate(docs):
        if 'dateOfPurchase' not in doc and 'createdAt' not in doc:
            print(f"Missing dates in doc {i}: {doc}")
            
if __name__ == "__main__":
    asyncio.run(check())
