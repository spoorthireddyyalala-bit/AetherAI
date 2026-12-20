
import useAirQualityData from "../hooks/useAirQualityData";
import AirQualityPageState from "../components/AirQualityPageState";
import PollutionComposition from "../components/PollutionComposition";

function PollutionPage() {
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

  const pollutants = [
    { name: "PM2.5", key: "pm2_5" },
    { name: "PM10", key: "pm10" },
    { name: "CO", key: "carbon_monoxide" },
    { name: "NO₂", key: "nitrogen_dioxide" },
    { name: "SO₂", key: "sulphur_dioxide" },
    { name: "O₃", key: "ozone" },
  ];

  return (
    <div className="space-y-6 text-[#243B30]">
      <div>
        <p className="text-xs font-bold tracking-widest text-[#39845B]">
          03 / POLLUTION INTELLIGENCE
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#174C38]">
          Pollution Intelligence
        </h1>

        <p className="mt-2 text-sm text-[#668174]">
          Understand the pollutant concentrations in {data.location.name}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#668174]">Current US AQI</p>
          <p className="mt-2 text-3xl font-bold text-[#174C38]">
            {data.aqi}
          </p>
          <p className="mt-1 text-sm text-[#39845B]">
            {data.category}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#668174]">PM2.5 Concentration</p>
          <p className="mt-2 text-3xl font-bold text-[#174C38]">
            {data.current.pm2_5}
          </p>
          <p className="mt-1 text-xs text-[#668174]">
            {data.units.pm2_5}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#668174]">PM10 Concentration</p>
          <p className="mt-2 text-3xl font-bold text-[#174C38]">
            {data.current.pm10}
          </p>
          <p className="mt-1 text-xs text-[#668174]">
            {data.units.pm10}
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#174C38]">
          Pollutant Concentration Analysis
        </h2>

        <p className="mt-1 text-sm text-[#668174]">
          Current concentration of six major air pollutants.
        </p>

        <div className="mt-6">
          <PollutionComposition
            current={data.current}
            units={data.units}
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-semibold text-[#174C38]">
          Pollutant Details
        </h2>

        <div className="space-y-4">
          {pollutants.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between border-b border-[#E2EEE5] pb-3 last:border-0"
            >
              <span className="text-sm text-[#668174]">
                {item.name}
              </span>

              <span className="font-semibold text-[#174C38]">
                {data.current[item.key] ?? "N/A"}{" "}
                {data.units[item.key] || ""}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#8BA294]">
        Source: {data.source}. Concentrations are modeled estimates.
        Different pollutants have different health guidelines, so raw
        concentrations should not be interpreted as relative toxicity.
      </p>
    </div>
  );
}

export default PollutionPage;
