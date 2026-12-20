
const API_BASE_URL = "http://127.0.0.1:8000";

export async function fetchAirQuality(city) {
  if (!city?.trim()) {
    throw new Error("Please enter a city name.");
  }

  const params = new URLSearchParams({ city: city.trim() });

  const response = await fetch(
    `${API_BASE_URL}/api/aqi/live?${params.toString()}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to fetch air-quality data.");
  }

  return data;
}
