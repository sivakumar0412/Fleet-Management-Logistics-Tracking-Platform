import asyncio
import logging
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.middleware import LoggingAndSecurityMiddleware
from app.api.v1.api import api_router
from app.database.session import engine, Base
from app.websocket.connection_manager import manager
from app.websocket.telemetry_simulator import start_telemetry_simulation
import app.database.base  # Ensure models registration

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("FleetFlowMain")

# Create database tables automatically
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Centralized Fleet Management and Logistics Tracking Platform API",
    version="1.0.0",
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom Middleware for Security Headers & Request Timing
app.add_middleware(LoggingAndSecurityMiddleware)

# API v1 Router Registration
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.on_event("startup")
async def startup_event():
    logger.info("FleetFlow API Backend server starting up...")
    # Start live telemetry simulation task in background
    asyncio.create_task(start_telemetry_simulation())

@app.get("/")
def root():
    return {
        "message": "Welcome to FleetFlow – Fleet Management & Logistics Tracking Platform API",
        "documentation": "/docs",
        "version": "1.0.0"
    }

# WebSockets Telemetry Endpoint
@app.websocket("/ws/telemetry")
async def websocket_telemetry_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Client can send commands or ping
            data = await websocket.receive_text()
            await manager.send_personal_message({"status": "received", "data": data}, websocket)
    except WebSocketDisconnect:
        manager.disconnect(websocket)
