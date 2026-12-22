from typing import List
from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.schemas.report import ReportCreate, ReportResponse
from app.models.report import Report
from app.models.vehicle import Vehicle
from app.models.shipment import Shipment
from app.models.driver import Driver
from app.models.fuel import FuelLog
from app.utils.exporters import export_to_csv, export_to_excel, export_to_pdf_summary
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[ReportResponse])
def get_reports(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(Report).all()

@router.post("/export")
def generate_and_export_report(
    report_type: str,  # Fleet, Driver, Fuel, Shipment
    file_format: str,  # PDF, Excel, CSV
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Generates structured dataset and exports as CSV, Excel, or formatted PDF."""
    raw_data = []
    if report_type == "Fleet":
        vehicles = db.query(Vehicle).all()
        raw_data = [{"ID": v.id, "Registration": v.registration_number, "Type": v.vehicle_type, "Make": v.make, "Status": v.status, "Capacity_KG": v.capacity_kg} for v in vehicles]
    elif report_type == "Shipment":
        shipments = db.query(Shipment).all()
        raw_data = [{"Tracking": s.tracking_number, "Sender": s.sender_name, "Receiver": s.receiver_name, "Status": s.status, "Weight_KG": s.weight_kg, "ETA": s.eta} for s in shipments]
    elif report_type == "Fuel":
        fuels = db.query(FuelLog).all()
        raw_data = [{"ID": f.id, "Vehicle_ID": f.vehicle_id, "Liters": f.fuel_amount_liters, "Cost_$": f.cost, "Odometer_KM": f.odometer_km, "Date": f.fuel_date} for f in fuels]
    else:
        drivers = db.query(Driver).all()
        raw_data = [{"ID": d.id, "License": d.license_number, "Rating": d.rating, "Status": d.status, "Total_Trips": d.total_trips} for d in drivers]

    report_record = Report(
        title=f"{report_type} Operational Report",
        report_type=report_type,
        file_format=file_format,
        generated_by_id=current_user.id
    )
    db.add(report_record)
    db.commit()

    if file_format == "CSV":
        content = export_to_csv(raw_data)
        return Response(content=content, media_type="text/csv", headers={"Content-Disposition": f"attachment; filename={report_type}_report.csv"})
    elif file_format == "Excel":
        content = export_to_excel(raw_data)
        return Response(content=content, media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", headers={"Content-Disposition": f"attachment; filename={report_type}_report.xlsx"})
    else:
        content = export_to_pdf_summary(f"{report_type} Operational Report", raw_data)
        return Response(content=content, media_type="text/plain", headers={"Content-Disposition": f"attachment; filename={report_type}_report.pdf"})
