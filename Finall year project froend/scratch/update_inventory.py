import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from bson.objectid import ObjectId
from datetime import datetime

async def update_inventory():
    uri = "mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0"
    client = AsyncIOMotorClient(uri)
    
    # Try final-Cluster0
    db = client["final-Cluster0"]
    cols = await db.list_collection_names()
    
    col_name = "inventory" if "inventory" in cols else "inventories" if "inventories" in cols else "products"
    
    print(f"Using collection: {col_name} in db: {db.name}")
    
    doc = {
        "_id": ObjectId("69c2b38590ddfac3ec11532c"),
        "productId": "Prod-101",
        "productName": "wood chair",
        "skuId": "sku-prod-101",
        "description": "WOODED CHAIR ",
        "color": "black",
        "manufacturer": "golden",
        "manufactureDate": datetime.fromisoformat("2025-12-12T08:40:00.000Z".replace("Z", "+00:00")),
        "price": 10000,
        "gst": 17,
        "quantity": 19,
        "createdAt": datetime.fromisoformat("2026-03-24T15:53:41.101Z".replace("Z", "+00:00")),
        "updatedAt": datetime.fromisoformat("2026-03-25T12:29:28.613Z".replace("Z", "+00:00"))
    }
    
    result = await db[col_name].replace_one({"_id": doc["_id"]}, doc, upsert=True)
    print(f"Update result: matched={result.matched_count}, modified={result.modified_count}, upserted_id={result.upserted_id}")
    
    # Verify
    inserted = await db[col_name].find_one({"_id": doc["_id"]})
    print(f"Fetched back: {inserted}")

if __name__ == "__main__":
    asyncio.run(update_inventory())
