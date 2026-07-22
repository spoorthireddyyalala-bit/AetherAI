import AQITrendChart from "../components/charts/AQITrendChart";

function AnalysisPage() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">AQI Trend Analysis</h1>
      <AQITrendChart
        data={[
          { date: "2026-07-14", aqi: 80 },
          { date: "2026-07-15", aqi: 120 },
          { date: "2026-07-16", aqi: 95 },
        ]}
      />
    </div>
  );
}

export default AnalysisPage;

