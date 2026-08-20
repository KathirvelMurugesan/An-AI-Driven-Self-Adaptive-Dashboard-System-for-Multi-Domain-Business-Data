from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class BarcodeScanCreate(BaseModel):
    barcode_data: str = Field(..., description="The encoded data from the barcode")
    format: Optional[str] = Field(None, description="Barcode format e.g. QR_CODE, EAN_13")
    location: Optional[str] = Field(None, description="Location of the scan")

class BarcodeScanResponse(BarcodeScanCreate):
    id: str
    scanned_at: datetime
    status: str = "processed"
