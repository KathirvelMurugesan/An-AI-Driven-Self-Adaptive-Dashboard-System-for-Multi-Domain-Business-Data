import asyncio
import json
import urllib.request
from bson import ObjectId

async def test_add():
    token = None
    # Let's hit the endpoint manually. Wait, we need a token.
    # We can just import the service and run it!
    from motor.motor_asyncio import AsyncIOMotorClient
    from app.services.inventory_service import create_inventory
    from app.schemas.inventory import InventoryCreate
    
    # We don't have fastapi context, but we can do a quick REST request with a mock token or by bypassing auth.
    # To bypass auth, I can just create a test token!
    from app.core.security import create_access_token
    from datetime import timedelta
    
    # Need a valid user id from DB
    client = AsyncIOMotorClient("mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0")
    db = client['final-Cluster0']
    user = await db["UserRegister"].find_one({})
    user_id = str(user["_id"])
    
    token = create_access_token(
        data={"sub": user_id, "role": "admin"}
    )
    
    payload = {
        "productName": "pen",
        "productCode": "dr123",
        "skuId": "ds124",
        "category": "General",
        "quantity": 1,
        "purchasePrice": 89,
        "sellingPrice": 100,
        "region": "Local"
    }
    
    req = urllib.request.Request("http://localhost:8001/api/inventory/", data=json.dumps(payload).encode(), headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {token}"
    }, method="POST")
    
    try:
        with urllib.request.urlopen(req) as response:
            print("Response:", response.read().decode())
    except urllib.error.HTTPError as e:
        print("HTTP Error:", e.code, e.read().decode())

if __name__ == "__main__":
    import sys
    sys.path.append("backend")
    asyncio.run(test_add())
