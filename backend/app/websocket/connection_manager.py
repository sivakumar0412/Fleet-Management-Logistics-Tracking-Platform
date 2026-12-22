import logging
from typing import List, Dict
from fastapi import WebSocket

logger = logging.getLogger("FleetFlowWS")

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []
        self.vehicle_subscriptions: Dict[int, List[WebSocket]] = {}

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        logger.info(f"WebSocket client connected. Total connections: {len(self.active_connections)}")

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        for v_id, subs in list(self.vehicle_subscriptions.items()):
            if websocket in subs:
                subs.remove(websocket)
        logger.info("WebSocket client disconnected.")

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception as e:
                logger.error(f"Error sending message over WebSocket: {e}")

    async def send_personal_message(self, message: dict, websocket: WebSocket):
        await websocket.send_json(message)

manager = ConnectionManager()
