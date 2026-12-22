def test_register_user(client):
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "testadmin@fleetflow.com",
            "password": "password123",
            "full_name": "Test Administrator",
            "phone": "+15550192",
            "role_name": "Administrator"
        }
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "testadmin@fleetflow.com"
    assert "id" in data

def test_login_user(client):
    response = client.post(
        "/api/v1/auth/login",
        data={"username": "testadmin@fleetflow.com", "password": "password123"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
