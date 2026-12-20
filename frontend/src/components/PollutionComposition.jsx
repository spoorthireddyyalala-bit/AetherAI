
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function PollutionComposition() {
  const data = {
    labels: ["CO", "NO2", "O3", "PM2.5", "SO2"],
    datasets: [
      {
        data: [20, 25, 15, 30, 10],
        backgroundColor: [
          "#EF4444",
          "#3B82F6",
          "#F59E0B",
          "#06B6D4",
          "#10B981",
        ],
        borderWidth: 2,
        borderColor: "#FFFFFF",
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#475569",
          padding: 18,
          usePointStyle: true,
        },
      },
    },
    cutout: "65%",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <h2 className="text-lg font-bold text-slate-900">
        Pollution Composition
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Dominant pollutants in the current AQI profile.
      </p>

      <div className="mt-5 h-64">
        <Doughnut data={data} options={options} />
      </div>

    </div>
  );
}

export default PollutionComposition;
