from fastapi import APIRouter, Depends
from typing import List
from app.schemas.finance import FinanceCreate
from app.services.finance_service import create_finance_entry, get_finances, get_finance_dashboard_stats
from app.api.deps import get_current_user

router = APIRouter()

@router.post("/", status_code=201)
async def add_finance_entry(finance_in: FinanceCreate, current_user: dict = Depends(get_current_user)):
    return await create_finance_entry(finance_in, str(current_user["_id"]))

@router.get("/", status_code=200)
async def list_finances(current_user: dict = Depends(get_current_user)):
    return await get_finances(str(current_user["_id"]))

@router.get("/dashboard/stats", status_code=200)
async def get_finance_stats(current_user: dict = Depends(get_current_user)):
    return await get_finance_dashboard_stats(str(current_user["_id"]))
