from fastapi import APIRouter, Depends
from typing import List
from app.schemas.sales import SaleCreate
from app.services.sales_service import create_sale, get_sales
from app.api.deps import get_current_user

router = APIRouter()

@router.post("/", status_code=201)
async def add_sale(sale_in: SaleCreate, current_user: dict = Depends(get_current_user)):
    return await create_sale(sale_in, str(current_user["_id"]))

@router.get("/", status_code=200)
async def list_sales(current_user: dict = Depends(get_current_user)):
    return await get_sales(str(current_user["_id"]))
