from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v, handler=None):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema, _):
        field_schema.update(type="string")

class UserRegisterCreate(BaseModel):
    ownerName: str
    companyName: Optional[str] = None
    phoneNumber: str
    password: str
    companyPhoneNumber: Optional[str] = None
    companyAddress: Optional[str] = None
    pincode: Optional[str] = None
    gstNumber: Optional[str] = None
    companyType: Optional[str] = None
    panCard: Optional[str] = None
    aadharNumber: Optional[str] = None
    email: EmailStr
    bankAccountNumber: Optional[str] = None
    bankIFSCCode: Optional[str] = None
    bankHolderName: Optional[str] = None
    bankName: Optional[str] = None
    state: Optional[str] = None
    companySize: Optional[str] = None
    role: str = "Admin"
    allocated_dashboards: list[str] = Field(default_factory=list)

class UserRegisterInDB(UserRegisterCreate):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )

class UserLogin(BaseModel):
    phoneNumber: Optional[str] = None
    email: Optional[EmailStr] = None
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
