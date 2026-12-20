
import httpx

GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality"


async def get_city_coordinates(city: str):
    params = {
        "name": city,
        "count": 1,
        "language": "en",
        "format": "json"
    }

    async with httpx.AsyncClient(timeout=15) as client:
        response = await client.get(GEOCODING_URL, params=params)
        response.raise_for_status()
        data = response.json()

    results = data.get("results", [])

    if not results:
        raise ValueError(f"City not found: {city}")

    place = results[0]

    return {
        "name": place["name"],
        "country": place.get("country", ""),
        "latitude": place["latitude"],
        "longitude": place["longitude"],
        "timezone": place.get("timezone", "auto")
    }


async def get_air_quality(city: str):
    location = await get_city_coordinates(city)

    params = {
        "latitude": location["latitude"],
        "longitude": location["longitude"],
        "current": (
            "us_aqi,european_aqi,pm2_5,pm10,"
            "carbon_monoxide,nitrogen_dioxide,"
            "sulphur_dioxide,ozone"
        ),
        "hourly": (
            "us_aqi,pm2_5,pm10,nitrogen_dioxide,"
            "sulphur_dioxide,ozone"
        ),
        "past_days": 1,
        "forecast_days": 1,
        "timezone": location["timezone"]
    }

    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.get(AIR_QUALITY_URL, params=params)
        response.raise_for_status()
        data = response.json()

    return {
        "city": location,
        "source": "Open-Meteo / CAMS",
        "current": data.get("current", {}),
        "hourly": data.get("hourly", {}),
        "units": data.get("current_units", {})
    }
