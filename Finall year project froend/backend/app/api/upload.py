import csv
import json
import io
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.core.database import get_db
from app.api.deps import get_current_user
from datetime import datetime
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/")
async def upload_dataset(file: UploadFile = File(...), current_user: dict = Depends(get_current_user)):
    """
    Upload a CSV or JSON dataset and save it to the database.
    Infers the domain (Sales or Inventory) based on file content.
    """
    try:
        content = await file.read()
        filename = file.filename.lower()
        
        data = []
        if filename.endswith('.csv'):
            try:
                stream = io.StringIO(content.decode('utf-8'))
                reader = csv.DictReader(stream)
                data = list(reader)
            except Exception as e:
                logger.error(f"CSV Parse Error: {e}")
                # Fallback for different encodings if needed
                stream = io.StringIO(content.decode('latin-1'))
                reader = csv.DictReader(stream)
                data = list(reader)
        elif filename.endswith('.json'):
            data = json.loads(content.decode('utf-8'))
        else:
            raise HTTPException(status_code=400, detail="Only CSV and JSON files are supported")

        if not data:
            return {"message": "Empty file", "domain": "Sales"}

        db = get_db()
        
        # Infer domain based on keys in the first record
        sample = data[0]
        keys = set(sample.keys())
        
        domain = "Sales" # default
        collection_name = "sales"
        
        # Heuristics for Inventory
        inventory_keys = {"quantity", "purchasePrice", "skuId", "manufacturer", "manufactureDate", "region"}
        # Heuristics for Sales
        sales_keys = {"totalAmount", "quantitySold", "paymentMethod", "customerId", "productCode"}
        # Heuristics for Finance
        finance_keys = {"transactionDate", "amount", "type"}
        
        inv_match = len(keys.intersection(inventory_keys))
        sales_match = len(keys.intersection(sales_keys))
        fin_match = len(keys.intersection(finance_keys))
        
        # Check if it's explicitly finance based on 'type' values (income, expense, etc)
        if "type" in keys:
            type_val = str(sample.get("type", "")).lower()
            if type_val in ["income", "expense", "asset", "liability"]:
                fin_match += 5

        if fin_match > sales_match and fin_match > inv_match:
            domain = "Finance"
            collection_name = "Finance"
        elif inv_match > sales_match:
            domain = "Inventory"
            collection_name = "inventory"
        else:
            domain = "Sales"
            collection_name = "sales"
        
        logger.info(f"Uploading to {domain} (Match: Inv={inv_match}, Sales={sales_match}, Fin={fin_match})")

        # Pre-process data
        processed_data = []
        user_id = current_user["_id"]
        
        for item in data:
            doc = {k: v for k, v in item.items() if v is not None and v != ""}
            doc["user_id"] = user_id
            doc["createdAt"] = datetime.utcnow()
            doc["updatedAt"] = datetime.utcnow()
            
            # Numeric conversion
            numeric_fields = [
                "totalAmount", "quantitySold", "quantity", "purchasePrice", 
                "sellingPrice", "costPriceAtSale", "sellingPriceAtSale", 
                "discount", "sgst", "cgst", "gst", "initialAmount", "monthlyDue",
                "amount"
            ]
            for k in numeric_fields:
                if k in doc:
                    try:
                        doc[k] = float(doc[k])
                    except:
                        pass
            
            # Sales specific: handle dateOfPurchase and customer context
            if collection_name == "sales":
                if "dateOfPurchase" not in doc:
                    doc["dateOfPurchase"] = datetime.utcnow()
                else:
                    try:
                        # Try parsing common date formats
                        doc["dateOfPurchase"] = datetime.fromisoformat(doc["dateOfPurchase"].replace("Z", "+00:00"))
                    except:
                        doc["dateOfPurchase"] = datetime.utcnow()
                
                # Ensure totalAmount exists
                if "totalAmount" not in doc:
                    sp = doc.get("sellingPriceAtSale") or doc.get("sellingPrice") or 0
                    q = doc.get("quantitySold") or doc.get("quantity") or 1
                    doc["totalAmount"] = float(sp) * int(q)

            # Finance specific: handle transactionDate
            if collection_name == "Finance":
                if "transactionDate" not in doc:
                    doc["transactionDate"] = datetime.utcnow()
                else:
                    try:
                        doc["transactionDate"] = datetime.fromisoformat(str(doc["transactionDate"]).replace("Z", "+00:00"))
                    except:
                        doc["transactionDate"] = datetime.utcnow()

            processed_data.append(doc)

        # Batch insert
        if processed_data:
            await db[collection_name].insert_many(processed_data)
            
            # If sales, also update/create Customer records for insights
            if collection_name == "sales":
                for item in processed_data:
                    customer_name = item.get("customerName") or item.get("place") or "Guest"
                    await db["Customer"].update_one(
                        {"customerName": customer_name},
                        {
                            "$inc": {
                                "totalSpent": item.get("totalAmount", 0), 
                                "purchaseCount": 1
                            },
                            "$set": {"lastPurchaseDate": datetime.utcnow()},
                            "$setOnInsert": {"createdAt": datetime.utcnow()}
                        },
                        upsert=True
                    )

        return {
            "status": "success",
            "message": f"Successfully uploaded {len(processed_data)} records to {domain}",
            "domain": domain,
            "count": len(processed_data)
        }

    except Exception as e:
        logger.error(f"Upload processing failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")
