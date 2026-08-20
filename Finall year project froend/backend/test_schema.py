from app.schemas.inventory import InventoryCreate, InventoryInDB
from bson import ObjectId

try:
    inv_in = InventoryCreate(**{
        "productName": "pen",
        "productCode": "dr124",
        "skuId": "ds124",
        "quantity": 1,
        "purchasePrice": 1951,
        "sellingPrice": 2000,
        "category": "General",
        "region": "Local"
    })
    print("Create:", inv_in.model_dump())
    
    inv_db = InventoryInDB(**inv_in.model_dump(), user_id=ObjectId())
    print("DB:", inv_db.model_dump(by_alias=True))
except Exception as e:
    print("Error:", e)
