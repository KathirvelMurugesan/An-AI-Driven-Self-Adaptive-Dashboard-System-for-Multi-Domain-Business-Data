from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime
from bson import ObjectId
from app.schemas.user import PyObjectId

class SaleBase(BaseModel):
    productCode: str
    productName: str
    skuId: str
    costPriceAtSale: float
    sellingPriceAtSale: float
    discount: float = 0.0
    sgst: float = 0.0
    cgst: float = 0.0
    paymentMethod: str # 'cash', 'upi', 'card', 'bank_transfer', 'emi', 'other'
    isEmi: bool = False
    initialAmount: float = 0.0
    monthlyDue: float = 0.0
    quantitySold: int = 1
    totalAmount: float

class SaleCreate(SaleBase):
    customerId: str # Will convert to ObjectId in service
    inventoryId: str # Will convert to ObjectId in service

class SaleInDB(SaleBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    salesId: int # AutoIncrement equivalent
    user_id: PyObjectId
    dateOfPurchase: datetime = Field(default_factory=datetime.utcnow)
    customerId: PyObjectId
    inventoryId: PyObjectId
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )
