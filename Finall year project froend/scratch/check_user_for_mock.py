import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["test"]
    user = await db["UserRegister"].find_one()
    print(user)

if __name__ == "__main__":
    asyncio.run(check())
