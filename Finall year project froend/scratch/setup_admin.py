import pymongo
import bcrypt
from datetime import datetime

def get_password_hash(password):
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def setup_admin():
    mongo_uri = "mongodb+srv://kathirvelmurugesan1_db_user:xTu7VN63qHKinDIS@final-cluster0.oy5x6vr.mongodb.net/?appName=final-Cluster0"
    client = pymongo.MongoClient(mongo_uri)
    db = client["final-Cluster0"]
    collection = db["UserRegister"]
    
    admin_data = {
        "ownerName": "Administrator",
        "companyName": "KK enterprices",
        "phoneNumber": "admin",
        "email": "admin@example.com",
        "password": get_password_hash("admin123"),
        "role": "Admin",
        "allocated_dashboards": ["sales", "inventory", "finance", "customer-insights"],
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow()
    }
    
    # Check if user already exists
    existing_user = collection.find_one({"phoneNumber": "admin"})
    if existing_user:
        print(f"Admin user already exists. Updating password...")
        collection.update_one(
            {"_id": existing_user["_id"]},
            {"$set": {"password": admin_data["password"], "role": "Admin"}}
        )
    else:
        print(f"Creating admin user...")
        collection.insert_one(admin_data)
    
    print("Admin setup complete.")

if __name__ == "__main__":
    setup_admin()
