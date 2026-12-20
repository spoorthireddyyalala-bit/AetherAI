
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Wind, MapPin, RefreshCw } from "lucide-react";
import { fetchAirQuality } from "../services/airQualityApi";

function AQICommandCenter() {
  const [searchParams] = useSearchParams();
  const city = searchParams.get("city") || "Hyderabad";

  const [aqiData, setAqiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const data = await fetchAirQuality(city);
      setAqiData(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [city]);

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center text-[#668174]">
        <RefreshCw className="mx-auto mb-3 animate-spin" size={28} />
        Fetching live air-quality data for {city}...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center">
        <p className="font-semibold text-red-600">{error}</p>
        <button
          onClick={loadData}
          className="mt-4 rounded-lg bg-[#26734D] px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const current = aqiData.current;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-[#668174]">Current Air Quality</p>
            <h2 className="mt-1 flex items-center gap-2 text-2xl font-bold text-[#174C38]">
              <MapPin size={21} />
              {aqiData.location.name}, {aqiData.location.country}
            </h2>
          </div>

          <button
            onClick={loadData}
            className="flex items-center gap-2 rounded-lg bg-[#E2F0E5] px-4 py-2 text-sm font-medium text-[#26734D]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl bg-[#EFF6F0] p-6">
            <p className="text-sm font-medium text-[#668174]">
              US Air Quality Index
            </p>

            <p className="mt-2 text-6xl font-bold text-[#174C38]">
              {aqiData.aqi}
            </p>

            <p className="mt-3 font-semibold text-[#39845B]">
              {aqiData.category}
            </p>
          </div>

          <div className="rounded-xl bg-[#EFF6F0] p-6">
            <div className="flex items-center gap-2 text-[#668174]">
              <Wind size={20} />
              <p className="text-sm font-medium">Pollutant Levels</p>
            </div>

            <div className="mt-4 space-y-3">
              {[
                ["PM2.5", current.pm2_5],
                ["PM10", current.pm10],
                ["CO", current.carbon_monoxide],
                ["NO₂", current.nitrogen_dioxide],
                ["SO₂", current.sulphur_dioxide],
                ["O₃", current.ozone],
              ].map(([name, value]) => (
                <div
                  key={name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-[#668174]">{name}</span>
                  <span className="font-semibold text-[#174C38]">
                    {value ?? "N/A"} {aqiData.units.pm2_5}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 text-xs text-[#8BA294]">
          Data source: {aqiData.source} · Updated: {current.time}
        </p>
      </div>
    </div>
  );
}

export default AQICommandCenter;
