import uuid
import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.shipment import ShipmentCreate, ShipmentResponse, ShipmentUpdate
from app.repositories.logistics_repo import shipment_repo
from app.api.deps import get_current_user, require_role
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[ShipmentResponse])
def get_shipments(
    status: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return shipment_repo.filter_shipments(db, status=status, search=search)

@router.post("/", response_model=ShipmentResponse, status_code=status.HTTP_201_CREATED)
def create_shipment(
    shipment_in: ShipmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager", "Dispatcher"]))
):
    tracking_num = f"TRK-{uuid.uuid4().hex[:8].upper()}"
    initial_timeline = json.dumps([{"status": "Created", "timestamp": "Just now", "location": shipment_in.origin}])
    
    shipment_data = shipment_in.dict()
    shipment_data["tracking_number"] = tracking_num
    shipment_data["timeline_json"] = initial_timeline
    
    db_obj = shipment_repo.model(**shipment_data)
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

@router.get("/{shipment_id}", response_model=ShipmentResponse)
def get_shipment(shipment_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    shipment = shipment_repo.get(db, id=shipment_id)
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")
    return shipment

@router.get("/track/{tracking_number}", response_model=ShipmentResponse)
def track_shipment(tracking_number: str, db: Session = Depends(get_db)):
    shipment = shipment_repo.get_by_tracking_number(db, tracking_num=tracking_number)
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment tracking number not found")
    return shipment

@router.put("/{shipment_id}", response_model=ShipmentResponse)
def update_shipment(
    shipment_id: int,
    shipment_in: ShipmentUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    shipment = shipment_repo.get(db, id=shipment_id)
    if not shipment:
        raise HTTPException(status_code=404, detail="Shipment not found")
    
    return shipment_repo.update(db, db_obj=shipment, obj_in=shipment_in)
