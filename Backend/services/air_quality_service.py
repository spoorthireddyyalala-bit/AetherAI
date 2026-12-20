
import os
import time
import asyncio
import math
import httpx

WAQI_BASE_URL = "https://api.waqi.info"
GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"

CACHE_DURATION = 600
MAX_STATION_DISTANCE_KM = 50

_cache = {}
_in_flight = {}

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
        return math.isfinite(float(value)) and float(value) >= 0
    except (TypeError, ValueError):
        return False


def distance_km(lat1, lon1, lat2, lon2):
    radius = 6371

    lat1, lon1, lat2, lon2 = map(
        math.radians, [lat1, lon1, lat2, lon2]
    )

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(lat1) * math.cos(lat2)
        * math.sin(dlon / 2) ** 2
    )

    return 2 * radius * math.asin(math.sqrt(a))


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

            # Step 1: Identify the requested Indian city.
            geo_response = await client.get(
                GEOCODING_URL,
                params={
                    "name": city.split(",")[0].strip(),
                    "count": 10,
                    "language": "en",
                    "format": "json"
                }
            )

            geo_response.raise_for_status()
            geo_payload = geo_response.json()

            locations = [
                item
                for item in geo_payload.get("results", [])
                if item.get("country_code") == "IN"
            ]

            if not locations:
                raise ValueError(
                    f"Could not identify {city} as an Indian city."
                )

            city_location = locations[0]

            city_lat = float(city_location["latitude"])
            city_lon = float(city_location["longitude"])

            # Step 2: Find the nearest WAQI monitoring station.
            response = await client.get(
                f"{WAQI_BASE_URL}/feed/geo:{city_lat};{city_lon}/",
                params={"token": token}
            )

            response.raise_for_status()
            feed = response.json()

            if feed.get("status") != "ok":
                raise ValueError(
                    f"No live AQI station is available near {city}."
                )

            # Step 3: Validate the returned station.
            data = feed.get("data", {})
            location = data.get("city", {})
            coordinates = location.get("geo", [])

            if len(coordinates) < 2:
                raise ValueError(
                    "Monitoring station coordinates are unavailable."
                )

            station = {"geo": coordinates}

            if not is_indian_station(station):
                raise ValueError(
                    "The nearest monitoring station is outside India."
                )

            station_lat = float(coordinates[0])
            station_lon = float(coordinates[1])

            distance = distance_km(
                city_lat,
                city_lon,
                station_lat,
                station_lon
            )

            if distance > MAX_STATION_DISTANCE_KM:
                raise ValueError(
                    f"No live AQI station was found within "
                    f"{MAX_STATION_DISTANCE_KM} km of {city}."
                )

            aqi = data.get("aqi")

            if not valid_aqi(aqi):
                raise ValueError(
                    "Live AQI is currently unavailable."
                )

            # Step 4: Extract pollutant readings.
            iaqi = data.get("iaqi", {})

            def pollutant(name):
                return iaqi.get(name, {}).get("v")

            current = {
                "us_aqi": int(float(aqi)),
                "european_aqi": None,
                "pm2_5": pollutant("pm25"),
                "pm10": pollutant("pm10"),
                "carbon_monoxide": pollutant("co"),
                "nitrogen_dioxide": pollutant("no2"),
                "sulphur_dioxide": pollutant("so2"),
                "ozone": pollutant("o3"),
                "time": data.get("time", {}).get("iso")
            }

            city_info = {
                "name": location.get("name", city),
                "country": "India",
                "latitude": station_lat,
                "longitude": station_lon,
                "timezone": "local"
            }

            # Step 5: Prepare the final API response.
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

            return result

    task = asyncio.create_task(fetch_data())
    _in_flight[key] = task

    try:
        result = await task

        _cache[key] = {
            "time": time.time(),
            "data": result
        }

        return result

    finally:
        _in_flight.pop(key, None)
