# tests/test_alerts.py

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_get_alerts():
    response = client.get("/alerts/")
    assert response.status_code == 200
    data = response.json()
    assert "alerts" in data
    assert isinstance(data["alerts"], list)
