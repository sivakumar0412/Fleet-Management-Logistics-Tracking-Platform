import sys
import os
import json
from datetime import datetime, timedelta

# Ensure app package is in path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.database.session import engine, SessionLocal, Base
from app.core.security import get_password_hash
from app.models.user import User, Role
from app.models.vehicle import Vehicle
from app.models.driver import Driver
from app.models.route import Route
from app.models.shipment import Shipment
from app.models.trip import Trip
from app.models.maintenance import Maintenance
from app.models.fuel import FuelLog
from app.models.notification import Notification
from app.models.log import ActivityLog

def seed():
    print("Initializing FleetFlow database tables...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # 1. Seed Roles
    print("Seeding Roles...")
    role_names = ["Administrator", "Fleet Manager", "Dispatcher", "Driver"]
    roles_map = {}
    for r_name in role_names:
        role = db.query(Role).filter(Role.name == r_name).first()
        if not role:
            role = Role(name=r_name, description=f"System {r_name} Role")
            db.add(role)
            db.commit()
            db.refresh(role)
        roles_map[r_name] = role

    # 2. Seed Users
    print("Seeding Users...")
    users_data = [
        {"email": "admin@fleetflow.com", "full_name": "Alexander Vance (Admin)", "role": "Administrator"},
        {"email": "manager@fleetflow.com", "full_name": "Sarah Jenkins (Fleet Mgr)", "role": "Fleet Manager"},
        {"email": "dispatcher@fleetflow.com", "full_name": "Marcus Brody (Dispatcher)", "role": "Dispatcher"},
        {"email": "driver1@fleetflow.com", "full_name": "John Doe (Driver)", "role": "Driver"},
        {"email": "driver2@fleetflow.com", "full_name": "Alice Smith (Driver)", "role": "Driver"},
        {"email": "driver3@fleetflow.com", "full_name": "Bob Martin (Driver)", "role": "Driver"}
    ]

    users_map = {}
    for u in users_data:
        user = db.query(User).filter(User.email == u["email"]).first()
        if not user:
            user = User(
                email=u["email"],
                hashed_password=get_password_hash("password123"),
                full_name=u["full_name"],
                phone="+1-800-555-0199",
                role_id=roles_map[u["role"]].id,
                is_active=True
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        users_map[u["email"]] = user

    # 3. Seed Drivers
    print("Seeding Drivers...")
    driver_users = [users_map["driver1@fleetflow.com"], users_map["driver2@fleetflow.com"], users_map["driver3@fleetflow.com"]]
    drivers_list = []
    for i, d_user in enumerate(driver_users):
        driver = db.query(Driver).filter(Driver.user_id == d_user.id).first()
        if not driver:
            driver = Driver(
                user_id=d_user.id,
                license_number=f"DL-99401{i+1}X",
                license_expiry="2028-12-31",
                status="On Duty" if i == 0 else "Available",
                rating=4.8 + (i * 0.1),
                total_trips=30 + (i * 15)
            )
            db.add(driver)
            db.commit()
            db.refresh(driver)
        drivers_list.append(driver)

    # 4. Seed Vehicles
    print("Seeding Vehicles...")
    vehicles_data = [
        {"reg": "VH-1001", "type": "Freight Truck", "make": "Volvo", "model": "FH16 Heavy Load", "cap": 28000.0, "fuel": "Diesel", "status": "In Transit"},
        {"reg": "VH-1002", "type": "Cargo Van", "make": "Mercedes-Benz", "model": "Sprinter 3500", "cap": 4500.0, "fuel": "Diesel", "status": "In Transit"},
        {"reg": "VH-1003", "type": "EV Transport", "make": "Tesla", "model": "Semi Electric", "cap": 22000.0, "fuel": "Electric", "status": "Available"},
        {"reg": "VH-1004", "type": "Flatbed Truck", "make": "Kenworth", "model": "T680 Premier", "cap": 32000.0, "fuel": "Diesel", "status": "Available"},
        {"reg": "VH-1005", "type": "Delivery Van", "make": "Ford", "model": "Transit Cargo", "cap": 3800.0, "fuel": "Petrol", "status": "Maintenance"}
    ]
    vehicles_list = []
    for i, v_info in enumerate(vehicles_data):
        v = db.query(Vehicle).filter(Vehicle.registration_number == v_info["reg"]).first()
        if not v:
            v = Vehicle(
                registration_number=v_info["reg"],
                vehicle_type=v_info["type"],
                make=v_info["make"],
                model=v_info["model"],
                capacity_kg=v_info["cap"],
                fuel_type=v_info["fuel"],
                status=v_info["status"],
                insurance_details="POL-994827104 Exp: 2027-05-15",
                rc_details="RC-US-7749102",
                purchase_date="2023-01-10",
                current_driver_id=drivers_list[i % len(drivers_list)].id
            )
            db.add(v)
            db.commit()
            db.refresh(v)
        vehicles_list.append(v)

    # 5. Seed Routes
    print("Seeding Routes...")
    routes_data = [
        {"name": "Route New York to Chicago", "orig": "New York", "o_lat": 40.7128, "o_lng": -74.0060, "dest": "Chicago", "d_lat": 41.8781, "d_lng": -87.6298, "dist": 1280.5, "time": 720, "type": "Fastest"},
        {"name": "Route Chicago to San Francisco", "orig": "Chicago", "o_lat": 41.8781, "o_lng": -87.6298, "dest": "San Francisco", "d_lat": 37.7749, "d_lng": -122.4194, "dist": 3400.0, "time": 1950, "type": "Shortest"},
        {"name": "Route Houston to Dallas", "orig": "Houston", "o_lat": 29.7604, "o_lng": -95.3698, "dest": "Dallas", "d_lat": 32.7767, "d_lng": -96.7970, "dist": 385.0, "time": 240, "type": "Fuel Efficient"}
    ]
    routes_list = []
    for r_info in routes_data:
        r = db.query(Route).filter(Route.name == r_info["name"]).first()
        if not r:
            r = Route(
                name=r_info["name"],
                origin_name=r_info["orig"],
                origin_lat=r_info["o_lat"],
                origin_lng=r_info["o_lng"],
                destination_name=r_info["dest"],
                destination_lat=r_info["d_lat"],
                destination_lng=r_info["d_lng"],
                distance_km=r_info["dist"],
                estimated_time_mins=r_info["time"],
                route_type=r_info["type"],
                polyline=f"{r_info['o_lat']},{r_info['o_lng']}|{r_info['d_lat']},{r_info['d_lng']}"
            )
            db.add(r)
            db.commit()
            db.refresh(r)
        routes_list.append(r)

    # 6. Seed Shipments
    print("Seeding Shipments...")
    shipments_data = [
        {"track": "TRK-98231", "sender": "Acme Electronics", "s_addr": "100 Tech Blvd, NY", "rec": "Global Tech Stores", "r_addr": "500 Logistics Way, Chicago", "orig": "New York", "dest": "Chicago", "w": 3400.0, "status": "In Transit", "eta": "5.5 Hours"},
        {"track": "TRK-98232", "sender": "Apex Manufacturing", "s_addr": "45 Industrial Pkwy, Chicago", "rec": "Pacific Retail Depot", "r_addr": "120 Harbor Dr, SF", "orig": "Chicago", "dest": "San Francisco", "w": 8900.0, "status": "In Transit", "eta": "14 Hours"},
        {"track": "TRK-98233", "sender": "BioMed Health Corp", "s_addr": "80 Medical Plaza, Houston", "rec": "Southwest Hospital", "r_addr": "200 Health Ave, Dallas", "orig": "Houston", "dest": "Dallas", "w": 1200.0, "status": "Delivered", "eta": "Completed"},
        {"track": "TRK-98234", "sender": "Summit Apparel", "s_addr": "30 Fashion St, Miami", "rec": "East Coast Outlets", "r_addr": "90 Commerce Rd, NY", "orig": "Miami", "dest": "New York", "w": 4500.0, "status": "Assigned", "eta": "Pending"}
    ]
    shipments_list = []
    for s_info in shipments_data:
        s = db.query(Shipment).filter(Shipment.tracking_number == s_info["track"]).first()
        if not s:
            s = Shipment(
                tracking_number=s_info["track"],
                sender_name=s_info["sender"],
                sender_address=s_info["s_addr"],
                receiver_name=s_info["rec"],
                receiver_address=s_info["r_addr"],
                origin=s_info["orig"],
                destination=s_info["dest"],
                weight_kg=s_info["w"],
                status=s_info["status"],
                eta=s_info["eta"],
                assigned_vehicle_id=vehicles_list[0].id,
                assigned_driver_id=drivers_list[0].id,
                timeline_json=json.dumps([{"status": s_info["status"], "timestamp": "Just now", "location": s_info["orig"]}])
            )
            db.add(s)
            db.commit()
            db.refresh(s)
        shipments_list.append(s)

    # 7. Seed Trips
    print("Seeding Trips...")
    trip_record = db.query(Trip).first()
    if not trip_record:
        t1 = Trip(
            trip_code="TRIP-1001",
            route_id=routes_list[0].id,
            vehicle_id=vehicles_list[0].id,
            driver_id=drivers_list[0].id,
            shipment_id=shipments_list[0].id,
            start_time=datetime.utcnow() - timedelta(hours=3),
            status="In Progress",
            actual_distance_km=450.0
        )
        t2 = Trip(
            trip_code="TRIP-1002",
            route_id=routes_list[2].id,
            vehicle_id=vehicles_list[2].id,
            driver_id=drivers_list[2].id,
            shipment_id=shipments_list[2].id,
            start_time=datetime.utcnow() - timedelta(days=1),
            end_time=datetime.utcnow() - timedelta(hours=18),
            status="Completed",
            actual_distance_km=385.0
        )
        db.add(t1)
        db.add(t2)
        db.commit()

    # 8. Seed Maintenance Records
    print("Seeding Maintenance Records...")
    m_record = db.query(Maintenance).first()
    if not m_record:
        db.add(Maintenance(
            vehicle_id=vehicles_list[4].id,
            service_type="Engine Service & Oil Change",
            scheduled_date="2026-07-25",
            cost=450.0,
            status="In Progress",
            notes="Routine 50,000 KM full engine checkup."
        ))
        db.add(Maintenance(
            vehicle_id=vehicles_list[0].id,
            service_type="Brake Pad Replacement",
            scheduled_date="2026-08-01",
            cost=280.0,
            status="Pending",
            notes="Scheduled front axle brake renewal."
        ))
        db.commit()

    # 9. Seed Fuel Logs
    print("Seeding Fuel Logs...")
    f_record = db.query(FuelLog).first()
    if not f_record:
        db.add(FuelLog(
            vehicle_id=vehicles_list[0].id,
            driver_id=drivers_list[0].id,
            fuel_amount_liters=180.5,
            cost=342.95,
            odometer_km=45200.0,
            fuel_date="2026-07-20",
            receipt_ref="RCP-88192"
        ))
        db.add(FuelLog(
            vehicle_id=vehicles_list[1].id,
            driver_id=drivers_list[1].id,
            fuel_amount_liters=65.0,
            cost=123.50,
            odometer_km=28400.0,
            fuel_date="2026-07-22",
            receipt_ref="RCP-88193"
        ))
        db.commit()

    # 10. Seed Notifications
    print("Seeding Notifications...")
    n_record = db.query(Notification).first()
    if not n_record:
        db.add(Notification(
            user_id=users_map["admin@fleetflow.com"].id,
            title="System Alert: Maintenance Due",
            message="Vehicle VH-1005 engine inspection is in progress.",
            notification_type="Maintenance",
            is_read=False
        ))
        db.add(Notification(
            user_id=users_map["manager@fleetflow.com"].id,
            title="Shipment In Transit",
            message="Shipment TRK-98231 has passed NY toll hub.",
            notification_type="Shipment",
            is_read=False
        ))
        db.commit()

    # 11. Activity Log Entry
    print("Seeding Activity Log...")
    db.add(ActivityLog(
        user_id=users_map["admin@fleetflow.com"].id,
        action="SYSTEM_SEED",
        details="Complete operational database seed finished successfully.",
        ip_address="127.0.0.1"
    ))
    db.commit()

    db.close()
    print("[SUCCESS] FleetFlow Database Seeded Successfully!")
    print("\nDefault Accounts:")
    print("  • Admin:         admin@fleetflow.com / password123")
    print("  • Fleet Manager: manager@fleetflow.com / password123")
    print("  • Dispatcher:    dispatcher@fleetflow.com / password123")
    print("  • Driver:        driver1@fleetflow.com / password123")

if __name__ == "__main__":
    seed()
