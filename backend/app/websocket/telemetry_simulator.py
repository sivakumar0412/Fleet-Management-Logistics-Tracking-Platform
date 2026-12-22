import asyncio
import random
import logging
from app.websocket.connection_manager import manager

logger = logging.getLogger("TelemetrySimulator")

# Initial vehicle telemetry data coordinates
SIMULATED_VEHICLES = [
    {"vehicle_id": 1, "reg": "VH-1001", "lat": 40.7128, "lng": -74.0060, "speed": 65.5, "heading": 90, "status": "In Transit", "driver": "John Doe", "shipment": "TRK-98231"},
    {"vehicle_id": 2, "reg": "VH-1002", "lat": 41.8781, "lng": -87.6298, "speed": 72.0, "heading": 180, "status": "In Transit", "driver": "Alice Smith", "shipment": "TRK-98232"},
    {"vehicle_id": 3, "reg": "VH-1003", "lat": 34.0522, "lng": -118.2437, "speed": 0.0, "heading": 0, "status": "Available", "driver": "Bob Martin", "shipment": None},
    {"vehicle_id": 4, "reg": "VH-1004", "lat": 29.7604, "lng": -95.3698, "speed": 58.4, "heading": 45, "status": "In Transit", "driver": "Charlie Brown", "shipment": "TRK-98233"},
    {"vehicle_id": 5, "reg": "VH-1005", "lat": 25.7617, "lng": -80.1918, "speed": 0.0, "heading": 0, "status": "Maintenance", "driver": None, "shipment": None}
]

async def start_telemetry_simulation():
    """Background loop that updates coordinates slightly and broadcasts telemetry every 3 seconds."""
    logger.info("Starting live GPS Telemetry simulation task...")
    while True:
        try:
            for vehicle in SIMULATED_VEHICLES:
                if vehicle["status"] == "In Transit":
                    vehicle["lat"] += random.uniform(-0.005, 0.005)
                    vehicle["lng"] += random.uniform(-0.005, 0.005)
                    vehicle["speed"] = round(random.uniform(50.0, 85.0), 1)

            payload = {
                "type": "TELEMETRY_UPDATE",
                "timestamp": asyncio.get_event_loop().time(),
                "vehicles": SIMULATED_VEHICLES
            }
            await manager.broadcast(payload)
            await asyncio.sleep(3)
        except Exception as e:
            logger.error(f"Telemetry simulation error: {e}")
            await asyncio.sleep(5)
