import sys
sys.path.append('.')
import asyncio
from app.core.database import connect_to_mongo
from app.services.inventory_service import create_inventory
from app.schemas.inventory import InventoryCreate
from motor.motor_asyncio import AsyncIOMotorClient

async def run():
    client = AsyncIOMotorClient("mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0")
    db = client['final-Cluster0']
    user = await db["UserRegister"].find_one({})
    
    await connect_to_mongo()
    
    payload = {
        'productName': 'pen',
        'productCode': 'dr125',
        'skuId': 'SKU-OOO',
        'category': 'General',
        'quantity': 1,
        'purchasePrice': 10,
        'sellingPrice': 100,
        'region': 'Local'
    }
    
    inv_in = InventoryCreate(**payload)
    
    try:
        res = await create_inventory(inv_in, str(user['_id']))
        print("Success:", res)
    except Exception as e:
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    asyncio.run(run())
