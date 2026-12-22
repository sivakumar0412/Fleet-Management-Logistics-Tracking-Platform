from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.vehicle import VehicleCreate, VehicleResponse, VehicleUpdate
from app.repositories.fleet_repo import vehicle_repo
from app.api.deps import get_current_user, require_role
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[VehicleResponse])
def get_vehicles(
    status: Optional[str] = None,
    vehicle_type: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Filter, search and list all fleet vehicles."""
    return vehicle_repo.filter_vehicles(db, status=status, vehicle_type=vehicle_type, search=search)

@router.post("/", response_model=VehicleResponse, status_code=status.HTTP_201_CREATED)
def create_vehicle(
    vehicle_in: VehicleCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager"]))
):
    existing = vehicle_repo.get_by_registration(db, reg_number=vehicle_in.registration_number)
    if existing:
        raise HTTPException(status_code=400, detail="Vehicle registration number already exists")
    return vehicle_repo.create(db, obj_in=vehicle_in)

@router.get("/{vehicle_id}", response_model=VehicleResponse)
def get_vehicle(vehicle_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    vehicle = vehicle_repo.get(db, id=vehicle_id)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return vehicle

@router.put("/{vehicle_id}", response_model=VehicleResponse)
def update_vehicle(
    vehicle_id: int,
    vehicle_in: VehicleUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager", "Dispatcher"]))
):
    vehicle = vehicle_repo.get(db, id=vehicle_id)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return vehicle_repo.update(db, db_obj=vehicle, obj_in=vehicle_in)

@router.delete("/{vehicle_id}")
def delete_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager"]))
):
    vehicle = vehicle_repo.remove(db, id=vehicle_id)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return {"message": "Vehicle removed successfully"}
