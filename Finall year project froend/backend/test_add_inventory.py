import sys
sys.path.append('.')
import asyncio
import json
import urllib.request
from app.core.security import create_access_token
from motor.motor_asyncio import AsyncIOMotorClient

async def run():
    client = AsyncIOMotorClient("mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0")
    db = client['final-Cluster0']
    user = await db["UserRegister"].find_one({})
    
    token = create_access_token({'sub': str(user['_id']), 'role': 'admin'})
    payload = {
        'productName': 'pen',
        'productCode': 'dr123',
        'skuId': 'ds124',
        'category': 'General',
        'quantity': 1,
        'purchasePrice': 89,
        'sellingPrice': 100,
        'region': 'Local'
    }
    req = urllib.request.Request(
        'http://localhost:8001/api/inventory/', 
        data=json.dumps(payload).encode(), 
        headers={'Content-Type':'application/json','Authorization':f'Bearer {token}'}, 
        method='POST'
    )
    try:
        res = urllib.request.urlopen(req)
        print("Success!", res.read().decode())
    except urllib.error.HTTPError as e:
        print("HTTP Error:", e.code, e.read().decode())

if __name__ == '__main__':
    asyncio.run(run())
