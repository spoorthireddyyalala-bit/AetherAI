def generate_recommendations(aqi_value: float) -> str:
    if aqi_value > 200:
        return "Stay indoors and use an air purifier."
    elif aqi_value > 150:
        return "Limit outdoor activity and wear a mask."
    elif aqi_value > 100:
        return "Sensitive groups should avoid outdoor activity."
    else:
        return "Air quality is good — enjoy outdoor activities."

