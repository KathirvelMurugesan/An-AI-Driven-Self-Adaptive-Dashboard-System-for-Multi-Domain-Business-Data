from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from bson import ObjectId
from app.core.database import get_db
from app.schemas.user import UserRegisterCreate, UserRegisterInDB
from app.api.deps import get_current_active_admin, get_current_user
from app.services.auth_service import register_user
from app.core.security import get_password_hash
from pydantic import BaseModel

router = APIRouter()

class UserResponse(BaseModel):
    id: str
    ownerName: str
    email: str
    phoneNumber: str
    companyName: str = None
    companyAddress: str = None
    companyPhoneNumber: str = None
    gstNumber: str = None
    bankAccountNumber: str = None
    bankHolderName: str = None
    bankName: str = None
    bankIFSCCode: str = None
    state: str = None
    pincode: str = None
    role: str
    allocated_dashboards: list[str]
    createdAt: str

class UserUpdate(BaseModel):
    ownerName: str = None
    email: str = None
    phoneNumber: str = None
    companyName: str = None
    companyAddress: str = None
    companyPhoneNumber: str = None
    gstNumber: str = None
    bankAccountNumber: str = None
    bankHolderName: str = None
    bankName: str = None
    bankIFSCCode: str = None
    state: str = None
    pincode: str = None
    role: str = None
    allocated_dashboards: list[str] = None
    password: str = None

@router.get("/", response_model=List[UserResponse])
async def get_users(current_user: dict = Depends(get_current_active_admin)):
    db = get_db()
    users = []
    cursor = db["UserRegister"].find({})
    async for document in cursor:
        users.append({
            "id": str(document["_id"]),
            "ownerName": document.get("ownerName", ""),
            "email": document.get("email", ""),
            "phoneNumber": document.get("phoneNumber", ""),
            "role": document.get("role", "Admin"),
            "allocated_dashboards": document.get("allocated_dashboards", []),
            "createdAt": str(document.get("createdAt", ""))
        })
    return users

@router.get("/me", response_model=UserResponse)
async def get_my_profile(current_user: dict = Depends(get_current_user)):
    return {
        "id": str(current_user["_id"]),
        "ownerName": current_user.get("ownerName", ""),
        "email": current_user.get("email", ""),
        "phoneNumber": current_user.get("phoneNumber", ""),
        "companyName": current_user.get("companyName", ""),
        "companyAddress": current_user.get("companyAddress", ""),
        "companyPhoneNumber": current_user.get("companyPhoneNumber", ""),
        "gstNumber": current_user.get("gstNumber", ""),
        "bankAccountNumber": current_user.get("bankAccountNumber", ""),
        "bankHolderName": current_user.get("bankHolderName", ""),
        "bankName": current_user.get("bankName", ""),
        "bankIFSCCode": current_user.get("bankIFSCCode", ""),
        "state": current_user.get("state", ""),
        "pincode": current_user.get("pincode", ""),
        "role": current_user.get("role", "Admin"),
        "allocated_dashboards": current_user.get("allocated_dashboards", []),
        "createdAt": str(current_user.get("createdAt", ""))
    }

@router.put("/me")
async def update_my_profile(user_update: UserUpdate, current_user: dict = Depends(get_current_user)):
    db = get_db()
    
    update_data = {}
    if user_update.ownerName is not None:
        update_data["ownerName"] = user_update.ownerName
    if user_update.email is not None:
        update_data["email"] = user_update.email
    if user_update.phoneNumber is not None:
        update_data["phoneNumber"] = user_update.phoneNumber
    if user_update.companyName is not None:
        update_data["companyName"] = user_update.companyName
    if user_update.companyAddress is not None:
        update_data["companyAddress"] = user_update.companyAddress
    if user_update.companyPhoneNumber is not None:
        update_data["companyPhoneNumber"] = user_update.companyPhoneNumber
    if user_update.gstNumber is not None:
        update_data["gstNumber"] = user_update.gstNumber
    if user_update.bankAccountNumber is not None:
        update_data["bankAccountNumber"] = user_update.bankAccountNumber
    if user_update.bankHolderName is not None:
        update_data["bankHolderName"] = user_update.bankHolderName
    if user_update.bankName is not None:
        update_data["bankName"] = user_update.bankName
    if user_update.bankIFSCCode is not None:
        update_data["bankIFSCCode"] = user_update.bankIFSCCode
    if user_update.state is not None:
        update_data["state"] = user_update.state
    if user_update.pincode is not None:
        update_data["pincode"] = user_update.pincode
        
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
        
    await db["UserRegister"].update_one(
        {"_id": current_user["_id"]},
        {"$set": update_data}
    )
    
    return {"message": "Profile updated successfully"}

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_user(user_in: UserRegisterCreate, current_user: dict = Depends(get_current_active_admin)):
    # register_user already handles password hashing and insertion
    user = await register_user(user_in)
    return {"message": "User created successfully", "user": user}

@router.put("/{user_id}")
async def update_user(user_id: str, user_update: UserUpdate, current_user: dict = Depends(get_current_active_admin)):
    db = get_db()
    
    update_data = {}
    if user_update.role is not None:
        update_data["role"] = user_update.role
    if user_update.allocated_dashboards is not None:
        update_data["allocated_dashboards"] = user_update.allocated_dashboards
    if user_update.ownerName is not None:
        update_data["ownerName"] = user_update.ownerName
    if user_update.email is not None:
        update_data["email"] = user_update.email
    if user_update.phoneNumber is not None:
        update_data["phoneNumber"] = user_update.phoneNumber
    if user_update.password is not None and user_update.password.strip() != "":
        update_data["password"] = get_password_hash(user_update.password)
        
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
        
    result = await db["UserRegister"].update_one(
        {"_id": ObjectId(user_id)},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
        
    return {"message": "User updated successfully"}
