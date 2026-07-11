# services/analysis_service.py

def generate_alerts(aqi_value: float) -> list[str]:
    alerts = []
    if aqi_value > 200:
        alerts.append("🚨 AQI is very hazardous — stay indoors!")
    elif aqi_value > 150:
        alerts.append("⚠️ AQI is unhealthy — avoid outdoor activity")
    elif aqi_value > 100:
        alerts.append("⚠️ AQI is unhealthy for sensitive groups")
    return alerts
def average_aqi(values: list[float]) -> float:
    return sum(values) / len(values) if values else 0

def trend_direction(values: list[float]) -> str:
    if len(values) < 2:
        return "No trend"
    return "Rising" if values[-1] > values[0] else "Falling"
