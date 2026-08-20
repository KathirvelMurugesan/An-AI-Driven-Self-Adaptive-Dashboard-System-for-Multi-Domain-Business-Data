from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime
from bson import ObjectId
from app.schemas.user import PyObjectId

class InventoryBase(BaseModel):
    productCode: Optional[str] = None
    productName: str
    skuId: Optional[str] = None
    description: Optional[str] = None
    color: Optional[str] = None
    manufacturer: Optional[str] = None
    manufactureDate: Optional[datetime] = None
    category: Optional[str] = None
    reference: Optional[str] = None
    entryDate: Optional[datetime] = None
    region: Optional[str] = None
    purchasePrice: float = 0.0
    sellingPrice: float = 0.0
    gst: float = 18.0
    quantity: int = 1

class InventoryCreate(InventoryBase):
    pass

class InventoryInDB(InventoryBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    user_id: PyObjectId
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )
