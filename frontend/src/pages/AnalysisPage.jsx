
import AQITrendChart from "../components/charts/AQITrendChart";

function AnalysisPage() {
  return (
    <div className="min-h-full rounded-2xl bg-[#F4F7FA] p-4 sm:p-6">

      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-600">
          Environmental Analytics
        </p>

        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          AQI Trend Analysis
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Explore air quality trends and pollution patterns.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <AQITrendChart
          data={[
            { date: "2026-07-14", aqi: 80 },
            { date: "2026-07-15", aqi: 120 },
            { date: "2026-07-16", aqi: 95 },
          ]}
        />
      </div>

    </div>
  );
}

export default AnalysisPage;
