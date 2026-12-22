from typing import List, Optional
from sqlalchemy.orm import Session
from app.repositories.base import CRUDBase
from app.models.shipment import Shipment
from app.models.route import Route
from app.models.trip import Trip

class ShipmentRepository(CRUDBase[Shipment]):
    def get_by_tracking_number(self, db: Session, tracking_num: str) -> Optional[Shipment]:
        return db.query(Shipment).filter(Shipment.tracking_number == tracking_num).first()

    def filter_shipments(self, db: Session, status: Optional[str] = None, search: Optional[str] = None) -> List[Shipment]:
        query = db.query(Shipment)
        if status:
            query = query.filter(Shipment.status == status)
        if search:
            query = query.filter(
                (Shipment.tracking_number.ilike(f"%{search}%")) |
                (Shipment.sender_name.ilike(f"%{search}%")) |
                (Shipment.receiver_name.ilike(f"%{search}%")) |
                (Shipment.origin.ilike(f"%{search}%")) |
                (Shipment.destination.ilike(f"%{search}%"))
            )
        return query.all()

class RouteRepository(CRUDBase[Route]):
    pass

class TripRepository(CRUDBase[Trip]):
    def get_by_code(self, db: Session, code: str) -> Optional[Trip]:
        return db.query(Trip).filter(Trip.trip_code == code).first()

shipment_repo = ShipmentRepository(Shipment)
route_repo = RouteRepository(Route)
trip_repo = TripRepository(Trip)
