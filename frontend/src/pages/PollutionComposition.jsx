
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function PollutionComposition({ current, units }) {
  const pollutants = [
    { name: "PM2.5", key: "pm2_5" },
    { name: "PM10", key: "pm10" },
    { name: "Carbon Monoxide", key: "carbon_monoxide" },
    { name: "Nitrogen Dioxide", key: "nitrogen_dioxide" },
    { name: "Sulphur Dioxide", key: "sulphur_dioxide" },
    { name: "Ozone", key: "ozone" },
  ];

  const chartData = {
    labels: pollutants.map((item) => item.name),
    datasets: [
      {
        label: "Concentration",
        data: pollutants.map((item) => current[item.key]),
        backgroundColor: [
          "#39845B",
          "#65A879",
          "#91B99A",
          "#4C9270",
          "#A6C9AE",
          "#26734D",
        ],
        borderRadius: 7,
        barThickness: 22,
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.parsed.x} ${units.pm2_5 || "μg/m³"}`,
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: `Concentration (${units.pm2_5 || "μg/m³"})`,
          color: "#668174",
        },
        ticks: {
          color: "#668174",
        },
        grid: {
          color: "#E2EEE5",
        },
      },
      y: {
        ticks: {
          color: "#174C38",
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="h-[390px] w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default PollutionComposition;
