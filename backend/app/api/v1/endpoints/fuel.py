from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.fuel import FuelLogCreate, FuelLogResponse
from app.repositories.fleet_repo import fuel_repo
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[FuelLogResponse])
def get_fuel_logs(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return fuel_repo.get_multi(db)

@router.post("/", response_model=FuelLogResponse, status_code=status.HTTP_201_CREATED)
def create_fuel_log(
    fuel_in: FuelLogCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return fuel_repo.create(db, obj_in=fuel_in)
