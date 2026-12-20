
import { MapPin } from "lucide-react";
import useAirQualityData from "../hooks/useAirQualityData";
import AirQualityPageState from "../components/AirQualityPageState";
import HotspotMonitoring from "../components/HotspotMonitoring";

function HotspotsPage() {
  const { city, data, loading, error, refresh } = useAirQualityData();

  if (loading || error) {
    return (
      <AirQualityPageState
        loading={loading}
        error={error}
        city={city}
        onRetry={refresh}
      />
    );
  }

  return (
    <div className="space-y-6 text-[#243B30]">
      <div>
        <p className="text-xs font-bold tracking-widest text-[#39845B]">
          05 / HOTSPOT MONITORING
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#174C38]">
          Geographic Air Quality Monitoring
        </h1>

        <p className="mt-2 text-sm text-[#668174]">
          Explore the selected city's location and current air-quality
          information.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm">
        <div className="rounded-xl bg-[#E2F0E5] p-3 text-[#39845B]">
          <MapPin size={24} />
        </div>

        <div>
          <p className="text-sm text-[#668174]">Selected city</p>
          <h2 className="text-xl font-bold text-[#174C38]">
            {data.location.name}, {data.location.country}
          </h2>
          <p className="mt-1 text-sm text-[#39845B]">
            AQI {data.aqi} · {data.category}
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#174C38]">
          Interactive Location Map
        </h2>

        <HotspotMonitoring data={data} />
      </div>

      <p className="text-xs text-[#8BA294]">
        Air-quality source: {data.source}. Map tiles: OpenStreetMap.
      </p>
    </div>
  );
}

export default HotspotsPage;
