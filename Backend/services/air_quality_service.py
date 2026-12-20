
import os
import time
import asyncio
from urllib.parse import quote

import httpx

WAQI_URL = "https://api.waqi.info/feed"

CACHE_DURATION = 600
_cache = {}
_in_flight = {}


async def get_air_quality(city: str):
    key = city.strip().lower()

    if not key:
        raise ValueError("Please enter a city name.")

    now = time.time()
    cached = _cache.get(key)

    if cached and now - cached["time"] < CACHE_DURATION:
        return cached["data"]

    if key in _in_flight:
        return await _in_flight[key]

    async def fetch_data():
        token = os.getenv("WAQI_TOKEN")

        if not token:
            raise ValueError("WAQI API token is not configured.")

        city_path = quote(city.strip(), safe="")

        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.get(
                f"{WAQI_URL}/{city_path}/",
                params={"token": token}
            )
            response.raise_for_status()
            payload = response.json()

        if payload.get("status") != "ok":
            raise ValueError(
                f"WAQI could not retrieve data for {city}. "
                "Please try another city."
            )

        data = payload.get("data", {})
        iaqi = data.get("iaqi", {})

        def pollutant(key):
            value = iaqi.get(key, {}).get("v")
            return value

        aqi = data.get("aqi")

        if aqi is None or not str(aqi).isdigit():
            raise ValueError("AQI data is currently unavailable.")

        location = data.get("city", {})
        coordinates = location.get("geo", [])

        city_info = {
            "name": location.get("name", city),
            "country": "",
            "latitude": coordinates[0] if len(coordinates) > 0 else None,
            "longitude": coordinates[1] if len(coordinates) > 1 else None,
            "timezone": "local"
        }

        current = {
            "us_aqi": int(aqi),
            "european_aqi": None,
            "pm2_5": pollutant("pm25"),
            "pm10": pollutant("pm10"),
            "carbon_monoxide": pollutant("co"),
            "nitrogen_dioxide": pollutant("no2"),
            "sulphur_dioxide": pollutant("so2"),
            "ozone": pollutant("o3"),
            "time": data.get("time", {}).get("iso")
        }

        hourly = {
            "time": [],
            "us_aqi": [],
            "pm2_5": [],
            "pm10": [],
            "nitrogen_dioxide": [],
            "sulphur_dioxide": [],
            "ozone": []
        }

        result = {
            "city": city_info,
            "source": "World Air Quality Index (WAQI)",
            "current": current,
            "hourly": hourly,
            "units": {
                "us_aqi": "AQI",
                "european_aqi": "AQI",
                "pm2_5": "AQI sub-index",
                "pm10": "AQI sub-index",
                "carbon_monoxide": "AQI sub-index",
                "nitrogen_dioxide": "AQI sub-index",
                "sulphur_dioxide": "AQI sub-index",
                "ozone": "AQI sub-index"
            }
        }

        _cache[key] = {
            "time": time.time(),
            "data": result
        }

        return result

    task = asyncio.create_task(fetch_data())
    _in_flight[key] = task

    try:
        return await task
    finally:
        _in_flight.pop(key, None)
