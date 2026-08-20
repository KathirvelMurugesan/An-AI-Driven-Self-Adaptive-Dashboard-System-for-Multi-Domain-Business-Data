from fastapi import APIRouter, WebSocket, WebSocketDisconnect, HTTPException
from typing import List
import json
from app.schemas.barcode import BarcodeScanCreate, BarcodeScanResponse
from app.services.barcode_service import barcode_service
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast_scan(self, scan_data: dict):
        if "scanned_at" in scan_data and hasattr(scan_data["scanned_at"], "isoformat"):
            scan_data["scanned_at"] = scan_data["scanned_at"].isoformat()
            
        message = json.dumps({"type": "NEW_SCAN", "data": scan_data})
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except Exception as e:
                logger.error(f"Error sending message to websocket: {e}")

manager = ConnectionManager()

@router.post("/", response_model=BarcodeScanResponse, status_code=201)
async def process_scan(scan: BarcodeScanCreate):
    try:
        saved_scan = await barcode_service.save_scan(scan.dict())
        await manager.broadcast_scan(saved_scan)
        return saved_scan
    except Exception as e:
        logger.error(f"Error processing barcode scan: {e}")
        raise HTTPException(status_code=500, detail="Failed to process scan")

@router.get("/", response_model=List[BarcodeScanResponse])
async def get_recent_scans():
    try:
        scans = await barcode_service.get_recent_scans()
        return scans
    except Exception as e:
        logger.error(f"Error fetching scans: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch scans")

@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)
