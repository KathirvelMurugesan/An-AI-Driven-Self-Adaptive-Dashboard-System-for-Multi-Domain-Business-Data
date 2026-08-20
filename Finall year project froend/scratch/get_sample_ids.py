import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def find_ids():
    uri = "mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0"
    client = AsyncIOMotorClient(uri)
    db = client['final-Cluster0']
    
    customer = await db['Customer'].find_one()
    inventory = await db['inventory'].find_one()
    
    print(f"Sample Customer ID: {customer.get('_id') if customer else 'Not Found'}")
    print(f"Sample Inventory ID: {inventory.get('_id') if inventory else 'Not Found'}")

if __name__ == "__main__":
    asyncio.run(find_ids())
