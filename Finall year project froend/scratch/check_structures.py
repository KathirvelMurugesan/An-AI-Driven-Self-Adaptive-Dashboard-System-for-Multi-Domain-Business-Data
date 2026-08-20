import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check_data_structures():
    uri = "mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0"
    client = AsyncIOMotorClient(uri)
    db = client["final-Cluster0"]
    
    print("\n--- Inventory Structure ---")
    doc = await db["inventory"].find_one()
    print(doc)
    
    print("\n--- Sales Structure (More Records) ---")
    async for doc in db["sales"].find().limit(3):
        print(doc.keys())
        print(doc)

    print("\n--- Counts ---")
    print("Sales:", await db["sales"].count_documents({}))
    print("Inventory:", await db["inventory"].count_documents({}))
    print("Finance:", await db["Finance"].count_documents({}))
    print("Customer:", await db["Customer"].count_documents({}))

if __name__ == "__main__":
    asyncio.run(check_data_structures())
