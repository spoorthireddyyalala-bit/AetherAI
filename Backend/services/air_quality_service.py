
import os
import time
import asyncio
import httpx

WAQI_BASE_URL = "https://api.waqi.info"

CACHE_DURATION = 600
_cache = {}
_in_flight = {}

# Broad geographic bounds for filtering Indian monitoring stations.
INDIA_BOUNDS = {
    "min_lat": 5.0,
    "max_lat": 38.0,
    "min_lon": 67.0,
    "max_lon": 99.0,
}


def is_indian_station(station):
    geo = station.get("geo") or []

    if len(geo) < 2:
        return False

    try:
        lat, lon = float(geo[0]), float(geo[1])
    except (TypeError, ValueError):
        return False

    return (
        INDIA_BOUNDS["min_lat"] <= lat <= INDIA_BOUNDS["max_lat"]
        and INDIA_BOUNDS["min_lon"] <= lon <= INDIA_BOUNDS["max_lon"]
    )


def valid_aqi(value):
    try:
        return int(value) >= 0
    except (TypeError, ValueError):
        return False


async def get_air_quality(city: str):
    city = city.strip()

    if not city:
        raise ValueError("Please enter an Indian city name.")

    key = city.lower()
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

        async with httpx.AsyncClient(timeout=30) as client:

            # Search for stations matching the requested Indian city.
            response = await client.get(
                f"{WAQI_BASE_URL}/search/",
                params={
                    "keyword": f"{city}, India",
                    "token": token
                }
            )
            response.raise_for_status()
            payload = response.json()

            if payload.get("status") != "ok":
                raise ValueError("Unable to search for this city.")

            stations = payload.get("data", [])

            # Retry with the city name if the country-qualified search
            # does not return any Indian stations.
            if not stations:
                response = await client.get(
                    f"{WAQI_BASE_URL}/search/",
                    params={"keyword": city, "token": token}
                )
                response.raise_for_status()
                payload = response.json()

                if payload.get("status") != "ok":
                    raise ValueError("Unable to search for this city.")

                stations = payload.get("data", [])

            # Keep only stations within India's geographic bounds
            # and with a valid AQI reading.
            requested_city = city.split(",")[0].strip().lower()

            candidates = [
              item for item in stations
              if is_indian_station(item.get("station", {}))
              and valid_aqi(item.get("aqi"))
              and requested_city in (
                  item.get("station", {}).get("name", "").lower()
    )
]

            if not candidates:
                raise ValueError(
                    f"No live AQI monitoring station was found for "
                    f"{city} in India. Try another city."
                )

            # Prefer the closest textual match to the requested city.
            candidates.sort(
                key=lambda item: (
                    city.lower() not in
                    item.get("station", {}).get("name", "").lower()
                )
            )

            selected = candidates[0]
            station_id = selected.get("uid")

            if not station_id:
                raise ValueError("The monitoring station has no valid ID.")

            # Fetch the latest full reading from the selected station.
            response = await client.get(
                f"{WAQI_BASE_URL}/feed/@{station_id}/",
                params={"token": token}
            )
            response.raise_for_status()
            feed = response.json()

        if feed.get("status") != "ok":
            raise ValueError("Unable to retrieve the station's AQI.")

        data = feed.get("data", {})
        iaqi = data.get("iaqi", {})
        aqi = data.get("aqi")

        if not valid_aqi(aqi):
            raise ValueError("Live AQI is currently unavailable.")

        def pollutant(name):
            return iaqi.get(name, {}).get("v")

        location = data.get("city", {})
        coordinates = location.get("geo", [])

        city_info = {
            "name": location.get("name", city),
            "country": "India",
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

        result = {
            "city": city_info,
            "source": "World Air Quality Index (WAQI)",
            "current": current,
            "hourly": {
                "time": [],
                "us_aqi": [],
                "pm2_5": [],
                "pm10": [],
                "nitrogen_dioxide": [],
                "sulphur_dioxide": [],
                "ozone": []
            },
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
