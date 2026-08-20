from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import connect_to_mongo, close_mongo_connection
import logging

# Configure basic logging
logging.basicConfig(level=logging.INFO)

# Triggering reload for config changes
app = FastAPI(title=settings.PROJECT_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization"],
)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

@app.get("/")
async def root():
    return "Daii prasanna backend work aguthu + MongoDB connected ✅ (FastAPI VERSION)"

from app.api.auth import router as auth_router
from app.api.customers import router as customers_router
from app.api.inventory import router as inventory_router
from app.api.sales import router as sales_router
from app.api.finance import router as finance_router
from app.api.insights import router as insights_router
from app.api.ai_chat import router as ai_router
from app.api.users import router as users_router
from app.api.barcode import router as barcode_router
from app.api.upload import router as upload_router

app.include_router(auth_router, prefix="/api/auth", tags=["Auth"])
app.include_router(users_router, prefix="/api/users", tags=["Users"])
app.include_router(customers_router, prefix="/api/customers", tags=["Customers"])
app.include_router(inventory_router, prefix="/api/inventory", tags=["Inventory"])
app.include_router(sales_router, prefix="/api/sales", tags=["Sales"])
app.include_router(finance_router, prefix="/api/finance", tags=["Finance"])
app.include_router(insights_router, prefix="/api/insights", tags=["Insights"])
app.include_router(ai_router, tags=["AI Chat & Insights"])
app.include_router(barcode_router, prefix="/api/barcode", tags=["Barcode"])
app.include_router(upload_router, prefix="/api/upload", tags=["Upload"])
