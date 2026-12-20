
import {
  Wind,
  Droplets,
  Activity,
  Gauge,
  Cloud,
  MapPin,
  Clock,
} from "lucide-react";

import useAirQualityData from "../hooks/useAirQualityData";
import AirQualityPageState from "../components/AirQualityPageState";

function AtmosphericPage() {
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
    { name: "PM2.5", key: "pm2_5", icon: Wind, description: "Fine particles" },
    { name: "PM10", key: "pm10", icon: Cloud, description: "Coarse particles" },
    { name: "Carbon Monoxide", key: "carbon_monoxide", icon: Activity, description: "CO concentration" },
    { name: "Nitrogen Dioxide", key: "nitrogen_dioxide", icon: Gauge, description: "NO₂ concentration" },
    { name: "Sulphur Dioxide", key: "sulphur_dioxide", icon: Droplets, description: "SO₂ concentration" },
    { name: "Ozone", key: "ozone", icon: Wind, description: "O₃ concentration" },
  ];

  return (
    <div className="space-y-7 pb-8 text-[#243B30]">

      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#39845B]">
          02 / ATMOSPHERIC CONDITIONS
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#174C38]">
          Atmospheric Conditions
        </h1>

        <p className="mt-2 text-sm text-[#668174]">
          Monitor atmospheric pollutant concentrations across {data.location.name}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {pollutants.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.key}
              className="rounded-2xl border border-[#E2EEE5] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#174C38]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-[#8BA294]">
                    {item.description}
                  </p>
                </div>

                <div className="rounded-xl bg-[#E2F0E5] p-3 text-[#39845B]">
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-6 text-3xl font-bold text-[#174C38]">
                {data.current[item.key] ?? "N/A"}
              </p>

              <p className="mt-1 text-xs text-[#668174]">
                {data.units[item.key] || ""}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-3">

        <div className="rounded-2xl border border-[#E2EEE5] bg-white p-6 shadow-sm xl:col-span-2">
          <div>
            <h2 className="text-lg font-bold text-[#174C38]">
              Pollutant Levels Summary
            </h2>
            <p className="mt-1 text-sm text-[#668174]">
              Current concentration readings for major pollutants.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            {pollutants.map((item) => {
              const value = data.current[item.key];

              return (
                <div key={item.key}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-[#174C38]">
                      {item.name}
                    </span>

                    <span className="text-sm font-semibold text-[#39845B]">
                      {value ?? "N/A"} {data.units[item.key] || ""}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#EFF6F0]">
                    <div
                      className="h-full rounded-full bg-[#39845B]"
                      style={{
                        width: `${value == null ? 0 : Math.min((value / 150) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-5 text-xs text-[#8BA294]">
            Bars are scaled for visual comparison only, not health-risk levels.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2EEE5] bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#174C38]">
            Data Information
          </h2>

          <div className="mt-6 space-y-6">

            <div className="flex gap-3">
              <MapPin className="shrink-0 text-[#39845B]" size={20} />
              <div>
                <p className="text-xs text-[#8BA294]">Selected Location</p>
                <p className="mt-1 text-sm font-semibold text-[#174C38]">
                  {data.location.name}, {data.location.country}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Clock className="shrink-0 text-[#39845B]" size={20} />
              <div>
                <p className="text-xs text-[#8BA294]">Last Updated</p>
                <p className="mt-1 text-sm font-semibold text-[#174C38]">
                  {data.current.time}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Activity className="shrink-0 text-[#39845B]" size={20} />
              <div>
                <p className="text-xs text-[#8BA294]">Data Source</p>
                <p className="mt-1 text-sm font-semibold text-[#174C38]">
                  {data.source}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-[#EFF6F0] p-4">
            <p className="text-sm font-semibold text-[#174C38]">
              Understanding the data
            </p>
            <p className="mt-2 text-xs leading-5 text-[#668174]">
              These readings are modeled atmospheric estimates for the selected
              city coordinates, not direct sensor measurements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AtmosphericPage;
