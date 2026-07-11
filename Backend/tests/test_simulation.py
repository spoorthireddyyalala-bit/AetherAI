from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_run_simulation():
    response = client.post("/simulation/")
    assert response.status_code == 200
    data = response.json()
    # Check that "simulation" key exists
    assert "simulation" in data
    # Check that AQI is part of the simulated data
    assert "AQI" in data["simulation"]
    # Ensure AQI is a number
    assert isinstance(data["simulation"]["AQI"], (int, float))
