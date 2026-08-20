import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def run():
    client = AsyncIOMotorClient("mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0")
    db = client['final-Cluster0']
    
    try:
        await db['inventory'].drop_index('name_1')
        print("Dropped name_1 index")
    except Exception as e:
        print("Error dropping name_1:", e)
        
    try:
        await db['inventory'].drop_index('productId_1')
        print("Dropped productId_1 index")
    except Exception as e:
        print("Error dropping productId_1:", e)
        
    # Also, we should create unique indexes on the actual fields: productName and productCode!
    # Wait, productName shouldn't strictly be unique, but productCode and skuId should be.
    # Let's ensure productCode is unique.
    try:
        await db['inventory'].create_index('productCode', unique=True, sparse=True)
        print("Created unique index on productCode")
    except Exception as e:
        print("Error creating productCode index:", e)

    # Let's drop the skuId_1 index just in case it's conflicting with nulls too.
    # We can recreate it with sparse=True
    try:
        await db['inventory'].drop_index('skuId_1')
        print("Dropped skuId_1 index")
    except Exception as e:
        print("Error dropping skuId_1:", e)

    try:
        await db['inventory'].create_index('skuId', unique=True, sparse=True)
        print("Created unique sparse index on skuId")
    except Exception as e:
        print("Error creating skuId index:", e)

if __name__ == '__main__':
    asyncio.run(run())
