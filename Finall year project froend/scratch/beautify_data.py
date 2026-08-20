import asyncio
import os
import sys
import random

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), "backend"))

from app.core.database import get_db, connect_to_mongo

async def seed_data():
    await connect_to_mongo()
    db = get_db()
    
    # Diverse regions and cities
    regions_cities = [
        ("North America", ["New York", "Los Angeles", "Chicago", "Toronto"]),
        ("Europe", ["London", "Paris", "Berlin", "Madrid"]),
        ("Asia Pacific", ["Tokyo", "Sydney", "Mumbai", "Singapore", "Salem"]),
        ("Latin America", ["Mexico City", "Sao Paulo", "Buenos Aires"]),
        ("Middle East", ["Dubai", "Riyadh", "Istanbul"])
    ]
    
    payment_methods = ["Credit Card", "UPI", "Cash", "Bank Transfer", "PayPal"]
    
    # Get all sales
    cursor = db["sales"].find()
    async for sale in cursor:
        region, cities = random.choice(regions_cities)
        city = random.choice(cities)
        
        # If the sale already has "salem", we might want to keep it but assign it to Asia Pacific
        if sale.get("place") == "salem":
            region = "Asia Pacific"
            city = "Salem"
        
        update_data = {
            "region": region,
            "place": city,
            "paymentMethod": random.choice(payment_methods)
        }
        
        # Also fix some unrealistic amounts if they are too large
        if sale.get("totalAmount", 0) > 100000 and sale.get("productName") == "laptop":
             update_data["totalAmount"] = random.randint(50000, 150000)
             update_data["sellingPrice"] = update_data["totalAmount"]
        
        await db["sales"].update_one({"_id": sale["_id"]}, {"$set": update_data})
        print(f"Updated Sale {sale['_id']} with Region: {region}, City: {city}, Method: {update_data['paymentMethod']}")

if __name__ == "__main__":
    asyncio.run(seed_data())
