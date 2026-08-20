import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check():
    uri = 'mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0'
    client = AsyncIOMotorClient(uri)
    db = client['final-Cluster0']
    
    docs1 = await db['inventory'].find({'productCode': 'dr124'}).to_list(length=10)
    print("productCode dr124:", len(docs1))

    docs2 = await db['inventory'].find({'skuId': 'ds124'}).to_list(length=10)
    print("skuId ds124:", len(docs2))

    all_inv = await db['inventory'].find().to_list(length=100)
    print("Total inventory items:", len(all_inv))
    for item in all_inv[-5:]:
        print(item.get("productName"), item.get("productCode"), item.get("skuId"))

if __name__ == "__main__":
    asyncio.run(check())
