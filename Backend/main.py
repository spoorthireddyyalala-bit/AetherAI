
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from routes import aqi, simulation, alerts, user
from services.air_quality_service import get_air_quality

app = FastAPI(title="AetherAI Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "https://aetherai-frontend-2kta.onrender.com",
    "https://aether-ai-azure.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(aqi.router, prefix="/aqi", tags=["AQI"])
app.include_router(simulation.router, prefix="/simulation", tags=["Simulation"])
app.include_router(alerts.router, prefix="/alerts", tags=["Alerts"])
app.include_router(user.router, prefix="/user", tags=["User"])


@app.get("/")
def read_root():
    return {"message": "AetherAI backend is running"}


@app.get("/api/aqi/live")
async def get_live_aqi(city: str):
    try:
        data = await get_air_quality(city)
        aqi = data["current"].get("us_aqi")

        if aqi is None:
            raise HTTPException(
                status_code=502,
                detail="AQI data is currently unavailable."
            )

        if aqi <= 50:
            category = "Good"
        elif aqi <= 100:
            category = "Moderate"
        elif aqi <= 150:
            category = "Unhealthy for Sensitive Groups"
        elif aqi <= 200:
            category = "Unhealthy"
        elif aqi <= 300:
            category = "Very Unhealthy"
        else:
            category = "Hazardous"

        return {
            "status": "success",
            "location": data["city"],
            "aqi": aqi,
            "category": category,
            "current": data["current"],
            "units": data["units"],
            "hourly": data["hourly"],
            "source": data["source"]
        }

    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error))

    except httpx.HTTPError as error:
        print(f"OPEN-METEO ERROR: {repr(error)}")
        raise HTTPException(
           status_code=502,
           detail="Unable to retrieve air-quality data. Please try again."
    )
