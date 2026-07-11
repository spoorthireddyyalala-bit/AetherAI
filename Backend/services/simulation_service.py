# services/simulation_service.py

import random

def run_simulation():
    """
    Simulates AQI values for testing purposes.
    Returns a dictionary with simulated pollutant levels.
    """
    simulated_data = {
        "PM2.5": round(random.uniform(10, 100), 2),
        "PM10": round(random.uniform(20, 150), 2),
        "CO2": round(random.uniform(300, 500), 2),
        "NO2": round(random.uniform(5, 50), 2),
        "O3": round(random.uniform(10, 60), 2),
        "AQI": round(random.uniform(50, 200), 2),
    }
    return simulated_data
