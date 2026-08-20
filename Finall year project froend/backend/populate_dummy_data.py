import asyncio
from datetime import datetime, timedelta
import random
from app.core.config import settings
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
from app.core.security import get_password_hash

async def main():
    print("Connecting to MongoDB...")
    client = AsyncIOMotorClient(settings.MONGO_URI)
    db = client[settings.MONGO_DB]
    users_col = db["UserRegister"]
    customers_col = db["Customer"]
    sales_col = db["sales"]
    inventory_col = db["inventory"]
    finance_col = db["Finance"]

    print("Clearing existing data...")
    await customers_col.delete_many({})
    await sales_col.delete_many({})
    await inventory_col.delete_many({})
    await finance_col.delete_many({})

    # Ensure a default user exists to tie inventory and finance
    user = await users_col.find_one({"email": "admin@example.com"})
    if not user:
        user_res = await users_col.insert_one({
            "email": "admin@example.com",
            "ownerName": "Admin User",
            "phoneNumber": "0000000000",
            "password": get_password_hash("password123"),
            "role": "Admin",
            "allocated_dashboards": [],
            "createdAt": datetime.utcnow()
        })
        user_id = user_res.inserted_id
    else:
        user_id = user["_id"]

    print("Inserting customers...")
    regions = ["North America", "Europe", "Asia", "South America", "Oceania"]
    products = ["Laptop Pro", "Wireless Mouse", "Keyboard", "Monitor 4K", "USB-C Hub", "Headphones"]

    customers = []
    sales = []

    now = datetime.utcnow()

    # Generate 50 customers
    for i in range(1, 51):
        customer_oid = ObjectId()
        customer_id = str(customer_oid)
        customer_name = f"Customer {i:03d}"
        phone = f"555-{random.randint(1000, 9999)}"
        email = f"customer{i:03d}@example.com"
        
        # Decide segment roughly:
        # Champions: 5+ purchases or > 10000 spent
        # Loyalists: 3-4 purchases
        # New Users: 1 purchase
        # At Risk: 2 purchases or old purchases
        rand_val = random.random()
        if rand_val < 0.2:
            purchases = random.randint(5, 12)
            recency = random.randint(1, 30)
        elif rand_val < 0.5:
            purchases = random.randint(3, 4)
            recency = random.randint(10, 60)
        elif rand_val < 0.8:
            purchases = 1
            recency = random.randint(1, 15)
        else:
            purchases = random.randint(1, 2)
            recency = random.randint(61, 120)

        total_spent = 0
        last_purchase_date = now - timedelta(days=recency)

        for p in range(purchases):
            date_of_purchase = last_purchase_date - timedelta(days=p*random.randint(5, 20))
            amount = random.uniform(50, 1500)
            cost_price = amount * random.uniform(0.5, 0.8) # 50% to 80% of totalAmount
            total_spent += amount
            product_name = random.choice(products)
            # Occasional cross-sell bundle (same date, different product)
            if random.random() < 0.3:
                bundle_amount = random.uniform(20, 100)
                sales.append({
                    "user_id": user_id,
                    "customerId": customer_id,
                    "totalAmount": bundle_amount,
                    "costPrice": bundle_amount * random.uniform(0.5, 0.8),
                    "dateOfPurchase": date_of_purchase,
                    "productName": random.choice(products),
                    "region": random.choice(regions),
                    "discount": random.choice([0, 0, 0, 10, 20])
                })
                total_spent += sales[-1]["totalAmount"]
                
            sales.append({
                "user_id": user_id,
                "customerId": customer_id,
                "totalAmount": amount,
                "costPrice": cost_price,
                "dateOfPurchase": date_of_purchase,
                "productName": product_name,
                "region": random.choice(regions),
                "discount": random.choice([0, 0, 0, 10, 20])
            })

        customers.append({
            "_id": customer_oid,
            "user_id": user_id,
            "customerId": customer_id, # Keep for backwards compatibility
            "customerName": customer_name,
            "phone": phone,
            "email": email,
            "totalSpent": total_spent,
            "purchaseCount": purchases,
            "lastPurchaseDate": last_purchase_date,
            "createdAt": now - timedelta(days=random.randint(100, 365)),
            "updatedAt": now
        })

    await customers_col.insert_many(customers)
    await sales_col.insert_many(sales)
    print(f"Inserted {len(customers)} customers and {len(sales)} sales records.")

    print("Inserting inventory data...")
    inventory_items = []
    for i, prod in enumerate(products):
        inventory_items.append({
            "user_id": user_id,
            "name": prod,
            "productId": f"PROD-{i:03d}",
            "productCode": f"PROD-{i:03d}",
            "productName": prod,
            "skuId": f"SKU-{i:03d}",
            "description": f"High quality {prod}",
            "quantity": random.randint(10, 100),
            "purchasePrice": random.uniform(20, 500),
            "sellingPrice": random.uniform(60, 800),
            "region": random.choice(regions),
            "createdAt": now,
            "updatedAt": now
        })
    await inventory_col.insert_many(inventory_items)
    print(f"Inserted {len(inventory_items)} inventory records.")

    print("Inserting finance data...")
    finance_records = []
    finance_types = ["income", "expense", "asset", "liability"]
    categories = {"income": ["Sales", "Services"], "expense": ["Rent", "Salaries", "Utilities"], "asset": ["Equipment"], "liability": ["Loan"]}
    
    for _ in range(50):
        ftype = random.choice(finance_types)
        fcat = random.choice(categories[ftype])
        finance_records.append({
            "user_id": user_id,
            "type": ftype,
            "category": fcat,
            "amount": random.uniform(100, 5000),
            "description": f"Dummy {ftype} entry",
            "transactionDate": now - timedelta(days=random.randint(1, 60)),
            "createdAt": now,
            "updatedAt": now
        })
    await finance_col.insert_many(finance_records)
    print(f"Inserted {len(finance_records)} finance records.")

if __name__ == "__main__":
    asyncio.run(main())
