
import useAirQualityData from "../hooks/useAirQualityData";
import AirQualityPageState from "../components/AirQualityPageState";
import AQITrendChart from "../components/charts/AQITrendChart";

function TrendsPage() {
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

  const times = data.hourly.time || [];
  const values = data.hourly.us_aqi || [];

  const currentHour = data.current.time.slice(0, 13);

  const currentIndex = times.findIndex(
    (time) => time.slice(0, 13) === currentHour
  );

  const centerIndex = currentIndex >= 0
    ? currentIndex
    : values.length - 1;

  const startIndex = Math.max(0, centerIndex - 11);
  const endIndex = Math.min(values.length, centerIndex + 13);

  const trend = times
    .slice(startIndex, endIndex)
    .map((time, index) => ({
      date: new Date(time).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      aqi: values[startIndex + index],
    }));

  const chartCurrentIndex =
    currentIndex >= startIndex && currentIndex < endIndex
      ? currentIndex - startIndex
      : -1;

  const validValues = trend
    .map((item) => item.aqi)
    .filter((value) => value != null);

  return (
    <div className="space-y-6 text-[#243B30]">
      <div>
        <p className="text-xs font-bold tracking-widest text-[#39845B]">
          04 / AQI TRENDS
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#174C38]">
          Air Quality Trends
        </h1>

        <p className="mt-2 text-sm text-[#668174]">
          Hourly AQI history and forecast for {data.location.name}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#668174]">Current AQI</p>
          <p className="mt-2 text-3xl font-bold text-[#174C38]">
            {data.aqi}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#668174]">Lowest AQI</p>
          <p className="mt-2 text-3xl font-bold text-[#39845B]">
            {Math.min(...validValues)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#668174]">Highest AQI</p>
          <p className="mt-2 text-3xl font-bold text-[#174C38]">
            {Math.max(...validValues)}
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-[#174C38]">
          Hourly AQI Movement
        </h2>

        <p className="mt-1 text-xs text-[#8BA294]">
          US AQI · Hourly modeled data
        </p>

        <div className="mt-6">
          <AQITrendChart
            data={trend}
            currentIndex={chartCurrentIndex}
          />
        </div>
      </div>

      <p className="text-xs text-[#8BA294]">
        Source: {data.source}. Historical and forecast values are model
        estimates, not direct monitoring-station measurements.
      </p>
    </div>
  );
}

export default TrendsPage;
