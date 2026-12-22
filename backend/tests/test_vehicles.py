def test_create_and_get_vehicles(client):
    # First get auth token
    login_res = client.post(
        "/api/v1/auth/login",
        data={"username": "testadmin@fleetflow.com", "password": "password123"}
    )
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Create vehicle
    v_res = client.post(
        "/api/v1/vehicles/",
        json={
            "registration_number": "TEST-VH-9999",
            "vehicle_type": "Truck",
            "make": "Volvo",
            "model": "FH16",
            "capacity_kg": 25000.0,
            "fuel_type": "Diesel",
            "status": "Available"
        },
        headers=headers
    )
    assert v_res.status_code == 201
    assert v_res.json()["registration_number"] == "TEST-VH-9999"

    # List vehicles
    list_res = client.get("/api/v1/vehicles/", headers=headers)
    assert list_res.status_code == 200
    assert len(list_res.json()) >= 1
