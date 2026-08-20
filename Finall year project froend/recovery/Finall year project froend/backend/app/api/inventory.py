from fastapi import APIRouter, Depends
from typing import List
from app.schemas.inventory import InventoryCreate
from app.services.inventory_service import create_inventory, get_inventory, get_inventory_by_id
from app.api.deps import get_current_user

router = APIRouter()

@router.post("/", status_code=201)
async def add_inventory(inventory_in: InventoryCreate, current_user: dict = Depends(get_current_user)):
    return await create_inventory(inventory_in, str(current_user["_id"]))

@router.get("/", status_code=200)
async def list_inventory(current_user: dict = Depends(get_current_user)):
    return await get_inventory(str(current_user["_id"]))

@router.get("/{inventory_id}", status_code=200)
async def get_inventory_item(inventory_id: str, current_user: dict = Depends(get_current_user)):
    return await get_inventory_by_id(inventory_id, str(current_user["_id"]))
