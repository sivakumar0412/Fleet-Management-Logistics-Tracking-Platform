from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.maintenance import MaintenanceCreate, MaintenanceResponse, MaintenanceUpdate
from app.repositories.fleet_repo import maintenance_repo
from app.api.deps import get_current_user, require_role
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[MaintenanceResponse])
def get_maintenance_records(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return maintenance_repo.get_multi(db)

@router.post("/", response_model=MaintenanceResponse, status_code=status.HTTP_201_CREATED)
def schedule_maintenance(
    maint_in: MaintenanceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager"]))
):
    return maintenance_repo.create(db, obj_in=maint_in)

@router.put("/{maintenance_id}", response_model=MaintenanceResponse)
def update_maintenance(
    maintenance_id: int,
    maint_in: MaintenanceUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["Administrator", "Fleet Manager"]))
):
    maint = maintenance_repo.get(db, id=maintenance_id)
    if not maint:
        raise HTTPException(status_code=404, detail="Maintenance record not found")
    return maintenance_repo.update(db, db_obj=maint, obj_in=maint_in)
