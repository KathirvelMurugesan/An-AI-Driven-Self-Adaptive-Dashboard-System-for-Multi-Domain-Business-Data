from motor.motor_asyncio import AsyncIOMotorClient
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)

class Database:
    client: AsyncIOMotorClient = None
    db = None

db_instance = Database()

async def connect_to_mongo():
    logger.info("Connecting to MongoDB...")
    try:
        db_instance.client = AsyncIOMotorClient(settings.MONGO_URI)
        # Provide 'test' as the default if no database is specified in the URI
        db_instance.db = db_instance.client.get_default_database("test")
        logger.info(f"Connected to MongoDB. Database name: {db_instance.db.name}")
    except Exception as e:
        logger.error(f"Error connecting to MongoDB: {e}")
        raise e

async def close_mongo_connection():
    logger.info("Closing MongoDB connection...")
    if db_instance.client:
        db_instance.client.close()
        logger.info("MongoDB connection closed.")

def get_db():
    return db_instance.db
