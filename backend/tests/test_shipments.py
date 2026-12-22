def test_shipment_workflow(client):
    login_res = client.post(
        "/api/v1/auth/login",
        data={"username": "testadmin@fleetflow.com", "password": "password123"}
    )
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Create shipment
    ship_res = client.post(
        "/api/v1/shipments/",
        json={
            "sender_name": "Acme Logistics",
            "sender_address": "100 Warehouse Way",
            "receiver_name": "Global Trade Corp",
            "receiver_address": "500 Market St",
            "origin": "New York",
            "destination": "Chicago",
            "weight_kg": 1500.0,
            "volume_m3": 12.5,
            "status": "Created"
        },
        headers=headers
    )
    assert ship_res.status_code == 201
    tracking_num = ship_res.json()["tracking_number"]
    assert tracking_num.startswith("TRK-")

    # Track shipment
    track_res = client.get(f"/api/v1/shipments/track/{tracking_num}")
    assert track_res.status_code == 200
    assert track_res.json()["origin"] == "New York"
