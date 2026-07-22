import { Doughnut } from "react-chartjs-2";

function PollutionComposition() {
  const data = {
    labels: ["CO", "NO2", "O3", "PM2.5", "SO2"],
    datasets: [
      {
        data: [20, 25, 15, 30, 10],
        backgroundColor: ["#ef4444", "#3b82f6", "#f59e0b", "#22d3ee", "#10b981"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
      <h2 className="text-lg font-semibold text-white">Pollution Composition</h2>
      <p className="text-sm text-slate-400">
        Dominant sources shaping the current AQI profile.
      </p>
      <div className="mt-4">
        <Doughnut data={data} />
      </div>
    </div>
  );
}

export default PollutionComposition;
