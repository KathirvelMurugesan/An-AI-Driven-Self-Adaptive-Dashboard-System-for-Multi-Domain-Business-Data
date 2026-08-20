import asyncio
import sys
import os

# Add the current directory to sys.path so we can import 'app'
sys.path.append(os.getcwd())

from app.core.database import connect_to_mongo, get_db
from app.core.config import settings

async def main():
    print("Connecting to MongoDB...")
    await connect_to_mongo()
    db = get_db()
    count = await db['UserRegister'].count_documents({})
    print(f"User count in 'UserRegister' collection: {count}")
    
    cursor = db['UserRegister'].find({}).limit(5)
    async for doc in cursor:
        print(f"User: {doc.get('email')} | Role: {doc.get('role')} | ID: {doc.get('_id')}")

if __name__ == "__main__":
    asyncio.run(main())
