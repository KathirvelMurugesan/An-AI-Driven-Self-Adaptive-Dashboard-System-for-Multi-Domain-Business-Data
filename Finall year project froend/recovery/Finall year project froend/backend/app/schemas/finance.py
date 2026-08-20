from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime
from bson import ObjectId
from app.schemas.user import PyObjectId

class FinanceBase(BaseModel):
    type: str # 'income', 'expense', 'asset', 'liability'
    category: str
    amount: float
    description: Optional[str] = None
    transactionDate: datetime = Field(default_factory=datetime.utcnow)

class FinanceCreate(FinanceBase):
    reference_id: Optional[str] = None # Optional ID of Sale, Expense, etc.

class FinanceInDB(FinanceBase):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    user_id: PyObjectId
    reference_id: Optional[PyObjectId] = None
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )
