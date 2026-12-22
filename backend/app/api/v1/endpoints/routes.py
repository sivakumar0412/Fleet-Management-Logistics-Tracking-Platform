import json
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.route import RouteCreate, RouteResponse, RouteOptimizeRequest
from app.services.route_service import route_service
from app.repositories.logistics_repo import route_repo
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[RouteResponse])
def get_routes(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return route_repo.get_multi(db)

@router.post("/optimize", response_model=RouteResponse)
def optimize_route(
    req: RouteOptimizeRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Calculates Shortest, Fastest, or Fuel Efficient route and saves it to DB."""
    result = route_service.optimize_route(req.origin, req.destination, req.optimization_criteria)
    
    route_obj = route_repo.model(
        name=result["name"],
        origin_name=result["origin_name"],
        origin_lat=result["origin_lat"],
        origin_lng=result["origin_lng"],
        destination_name=result["destination_name"],
        destination_lat=result["destination_lat"],
        destination_lng=result["destination_lng"],
        waypoints_json=json.dumps(result["waypoints"]),
        distance_km=result["distance_km"],
        estimated_time_mins=result["estimated_time_mins"],
        route_type=result["route_type"],
        polyline=result["polyline"]
    )
    db.add(route_obj)
    db.commit()
    db.refresh(route_obj)
    return route_obj
