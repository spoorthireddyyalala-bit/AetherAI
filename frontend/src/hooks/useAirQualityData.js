
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchAirQuality } from "../services/airQualityApi";

export default function useAirQualityData() {
  const [searchParams] = useSearchParams();
  const city = searchParams.get("city") || "Hyderabad";

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const result = await fetchAirQuality(city);
        if (active) setData(result);
      } catch (err) {
        if (active) setError(err.message || "Unable to load air-quality data.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [city, refreshKey]);

  const refresh = useCallback(() => {
    setRefreshKey((key) => key + 1);
  }, []);

  return { city, data, loading, error, refresh };
}
