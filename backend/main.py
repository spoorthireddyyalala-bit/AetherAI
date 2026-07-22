from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AetherAI Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"message": "AetherAI backend is running"}


@app.get("/aqi/current")
@app.get("/api/aqi/current")
def get_current_aqi():
    return {"value": 162, "category": "Unhealthy"}


@app.get("/aqi/all")
@app.get("/api/aqi/all")
def get_all_aqi():
    return {
        "Delhi": 162,
        "Mumbai": 118,
        "Bengaluru": 89,
    }


@app.get("/aqi/trend")
@app.get("/api/aqi/trend")
def get_aqi_trend():
    return {
        "location": "Delhi",
        "values": [78, 84, 91, 102, 118],
    }


@app.get("/alerts")
@app.get("/alerts/")
@app.get("/api/alerts/")
def get_alerts():
    return {
        "alerts": [
            {
                "id": 1,
                "title": "High PM2.5 concentration",
                "severity": "moderate",
                "message": "Sensitive groups should limit outdoor activity.",
            },
            {
                "id": 2,
                "title": "Traffic congestion spike",
                "severity": "low",
                "message": "Vehicular emissions are contributing to local AQI uplift.",
            },
        ]
    }


@app.post("/simulation/")
@app.post("/api/simulation/")
def run_simulation():
    return {
        "status": "ok",
        "message": "Simulation started",
        "simulation": {
            "PM2.5": 38,
            "PM10": 24,
            "NO2": 16,
            "SO2": 8,
            "CO": 14,
        },
    }
