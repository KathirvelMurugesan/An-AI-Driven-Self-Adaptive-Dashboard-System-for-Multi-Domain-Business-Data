from fastapi import APIRouter, HTTPException, Depends
from app.schemas.user import UserRegisterCreate, UserLogin
from app.services.auth_service import register_user, authenticate_user

router = APIRouter()

@router.post("/register", status_code=201)
async def register(user_in: UserRegisterCreate):
    user = await register_user(user_in)
    return {"message": "User registered successfully", "user": user}

@router.post("/login", status_code=200)
async def login(login_data: UserLogin):
    return await authenticate_user(login_data)
