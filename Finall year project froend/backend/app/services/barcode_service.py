from app.core.database import get_db
from datetime import datetime
import asyncio

class BarcodeService:
    async def save_scan(self, scan_data: dict):
        db = get_db()
        if db is None:
            raise Exception("Database not connected")
        
        scan_doc = {
            "barcode_data": scan_data["barcode_data"],
            "format": scan_data.get("format"),
            "location": scan_data.get("location"),
            "scanned_at": datetime.utcnow(),
            "status": "processed"
        }
        
        result = await db.barcode_scans.insert_one(scan_doc)
        scan_doc["id"] = str(result.inserted_id)
        del scan_doc["_id"]
        return scan_doc

    async def get_recent_scans(self, limit: int = 50):
        db = get_db()
        if db is None:
            return []
        
        cursor = db.barcode_scans.find().sort("scanned_at", -1).limit(limit)
        scans = await cursor.to_list(length=limit)
        for scan in scans:
            scan["id"] = str(scan["_id"])
            del scan["_id"]
        return scans

barcode_service = BarcodeService()
