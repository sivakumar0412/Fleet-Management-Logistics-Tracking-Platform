from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.driver import DriverCreate, DriverResponse, DriverUpdate, AttendanceCreate, AttendanceResponse
from app.repositories.fleet_repo import driver_repo
from app.models.attendance import Attendance
from app.api.deps import get_current_user, require_role
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[DriverResponse])
def get_drivers(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return driver_repo.get_multi(db)

@router.post("/", response_model=DriverResponse, status_code=status.HTTP_201_CREATED)
def create_driver(
    driver_in: DriverCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager"]))
):
    existing = driver_repo.get_by_license(db, license_num=driver_in.license_number)
    if existing:
        raise HTTPException(status_code=400, detail="Driver license number already registered")
    return driver_repo.create(db, obj_in=driver_in)

@router.get("/{driver_id}", response_model=DriverResponse)
def get_driver(driver_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    driver = driver_repo.get(db, id=driver_id)
    if not driver:
        raise HTTPException(status_code=404, detail="Driver profile not found")
    return driver

@router.put("/{driver_id}", response_model=DriverResponse)
def update_driver(
    driver_id: int,
    driver_in: DriverUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager"]))
):
    driver = driver_repo.get(db, id=driver_id)
    if not driver:
        raise HTTPException(status_code=404, detail="Driver profile not found")
    return driver_repo.update(db, db_obj=driver, obj_in=driver_in)

@router.post("/attendance", response_model=AttendanceResponse)
def log_attendance(
    attendance_in: AttendanceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    record = Attendance(**attendance_in.dict())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record
