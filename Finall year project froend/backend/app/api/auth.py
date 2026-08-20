from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from app.schemas.user import UserRegisterCreate, UserLogin
from app.services.auth_service import register_user, authenticate_user

router = APIRouter()

@router.post("/register", status_code=201)
async def register(user_in: UserRegisterCreate, background_tasks: BackgroundTasks):
    user = await register_user(user_in, background_tasks)
    return {"message": "User registered successfully", "user": user}

@router.post("/login", status_code=200)
async def login(login_data: UserLogin, background_tasks: BackgroundTasks):
    return await authenticate_user(login_data, background_tasks)
