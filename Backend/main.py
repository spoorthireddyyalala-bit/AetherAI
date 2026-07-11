from fastapi import FastAPI
from routes import aqi, simulation, alerts, user

app = FastAPI(title="AetherAI Backend")

app.include_router(aqi.router, prefix="/aqi", tags=["AQI"])
app.include_router(simulation.router, prefix="/simulation", tags=["Simulation"])
app.include_router(alerts.router, prefix="/alerts", tags=["Alerts"])
app.include_router(user.router, prefix="/user", tags=["User"])
