from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.customer import CustomerCreate
from app.services.customer_service import create_customer, get_customers, get_customer_by_id
from app.api.deps import get_current_user

router = APIRouter()

@router.post("/", status_code=201)
async def add_customer(customer_in: CustomerCreate, current_user: dict = Depends(get_current_user)):
    return await create_customer(customer_in, str(current_user["_id"]))

@router.get("/", status_code=200)
async def list_customers(current_user: dict = Depends(get_current_user)):
    return await get_customers(str(current_user["_id"]))

@router.get("/{customer_id}", status_code=200)
async def get_customer(customer_id: str, current_user: dict = Depends(get_current_user)):
    return await get_customer_by_id(customer_id, str(current_user["_id"]))
