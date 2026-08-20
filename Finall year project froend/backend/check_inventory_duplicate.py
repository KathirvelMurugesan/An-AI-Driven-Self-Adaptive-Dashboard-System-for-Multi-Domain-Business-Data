import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def run():
    client = AsyncIOMotorClient("mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0")
    db = client['final-Cluster0']
    
    item1 = await db['inventory'].find_one({'productCode': 'dr125'})
    item2 = await db['inventory'].find_one({'skuId': 'SKU-OOO'})
    
    print("Item with productCode dr125:", item1)
    print("Item with skuId SKU-OOO:", item2)

if __name__ == '__main__':
    asyncio.run(run())
