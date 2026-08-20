import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check_db():
    uri = "mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0"
    client = AsyncIOMotorClient(uri)
    # Check default database
    db = client.get_default_database("test")
    print(f"Checking database: {db.name}")
    collections = await db.list_collection_names()
    print(f"Collections: {collections}")
    
    if "sales" in collections:
        print("\n--- Sales in 'sales' collection ---")
        async for doc in db["sales"].find().limit(20):
            print(f"ID: {doc.get('_id')}, Product: {doc.get('productName')}, Total: {doc.get('totalAmount')}")
    else:
        print("\n'sales' collection not found in this database.")

    # List all databases just in case
    dbs = await client.list_database_names()
    print(f"\nAll databases on cluster: {dbs}")
    
    for db_name in dbs:
        if db_name in ["admin", "local"]: continue
        curr_db = client[db_name]
        coll_names = await curr_db.list_collection_names()
        print(f"\nDatabase: {db_name}, Collections: {coll_names}")
        if "sales" in coll_names:
            print(f"Found 'sales' in {db_name}!")
            async for doc in curr_db["sales"].find().limit(5):
                print(f"  Sample: {doc.get('productName')} - {doc.get('totalAmount')}")

if __name__ == "__main__":
    asyncio.run(check_db())
