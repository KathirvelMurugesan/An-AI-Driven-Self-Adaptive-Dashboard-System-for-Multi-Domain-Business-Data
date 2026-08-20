from fastapi import HTTPException, status, BackgroundTasks
from pymongo.errors import DuplicateKeyError
from bson import ObjectId
from app.schemas.user import UserRegisterCreate, UserLogin, UserRegisterInDB
from app.core.security import get_password_hash, verify_password, create_access_token
from app.core.database import get_db
from app.services.email_service import send_registration_email, send_login_email
import logging

logger = logging.getLogger(__name__)

async def register_user(user_in: UserRegisterCreate, background_tasks: BackgroundTasks = None) -> dict:
    db = get_db()
    
    # Check if user exists by email or phone
    existing_user = await db["UserRegister"].find_one({
        "$or": [{"email": user_in.email}, {"phoneNumber": user_in.phoneNumber}]
    })
    
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="User with this email or phone number already exists"
        )
        
    user_dict = user_in.model_dump()
    user_dict["password"] = get_password_hash(user_dict["password"])
    
    user_db = UserRegisterInDB(**user_dict)
    user_to_insert = user_db.model_dump(by_alias=True)
    
    try:
        result = await db["UserRegister"].insert_one(user_to_insert)
        user_to_insert["_id"] = str(result.inserted_id)
        
        # Remove password before returning
        user_to_insert.pop("password", None)
        
        # Send registration email in background
        if background_tasks and user_to_insert.get("email"):
            name = user_to_insert.get("firstName", "User")
            if user_to_insert.get("lastName"):
                name += f" {user_to_insert.get('lastName')}"
            background_tasks.add_task(send_registration_email, user_to_insert["email"], name)
            
        return user_to_insert
    except DuplicateKeyError:
        raise HTTPException(status_code=400, detail="User already exists (Duplicate Key)")

async def authenticate_user(login_data: UserLogin, background_tasks: BackgroundTasks = None) -> dict:
    db = get_db()
    
    query = {}
    if login_data.email:
        query["email"] = login_data.email
    elif login_data.phoneNumber:
        query["phoneNumber"] = login_data.phoneNumber
    else:
        raise HTTPException(status_code=400, detail="Must provide email or phone number")
        
    print(f"DEBUG: Login Attempt - Query: {query}")
    user = await db["UserRegister"].find_one(query)
    if not user:
        print(f"DEBUG: Login Failed - User not found for query {query}")
        raise HTTPException(status_code=400, detail="Invalid credentials")
        
    is_valid = verify_password(login_data.password, user["password"])
    print(f"DEBUG: Password match for {query}: {is_valid}")
    if not is_valid:
        raise HTTPException(status_code=400, detail="Invalid credentials")
        
    access_token = create_access_token(subject=str(user["_id"]))
    
    user["_id"] = str(user["_id"])
    user.pop("password", None)
    
    # Send login email in background
    if background_tasks and user.get("email"):
        name = user.get("firstName", "User")
        if user.get("lastName"):
            name += f" {user.get('lastName')}"
        background_tasks.add_task(send_login_email, user["email"], name)
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }
