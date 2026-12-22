import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.trip import TripCreate, TripResponse, TripUpdate
from app.repositories.logistics_repo import trip_repo
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[TripResponse])
def get_trips(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return trip_repo.get_multi(db)

@router.post("/", response_model=TripResponse, status_code=status.HTTP_201_CREATED)
def create_trip(
    trip_in: TripCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    code = f"TRIP-{uuid.uuid4().hex[:6].upper()}"
    trip_data = trip_in.dict()
    trip_data["trip_code"] = code
    db_obj = trip_repo.model(**trip_data)
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

@router.put("/{trip_id}", response_model=TripResponse)
def update_trip(
    trip_id: int,
    trip_in: TripUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trip = trip_repo.get(db, id=trip_id)
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return trip_repo.update(db, db_obj=trip, obj_in=trip_in)
