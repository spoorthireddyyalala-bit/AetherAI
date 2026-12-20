
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function AQITrendChart({ data, currentIndex = -1 }) {
  const chartData = {
    labels: data.map((item) => item.date),
    datasets: [
      {
        label: "US AQI",
        data: data.map((item) => item.aqi),
        borderColor: "#39845B",
        backgroundColor: "rgba(57,132,91,0.12)",
        pointBackgroundColor: data.map((_, index) =>
          index === currentIndex ? "#174C38" : "#39845B"
        ),
        pointBorderColor: "#FFFFFF",
        pointRadius: data.map((_, index) =>
          index === currentIndex ? 7 : 3
        ),
        pointHoverRadius: 8,
        borderWidth: 3,
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: "index",
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#174C38",
        titleColor: "#FFFFFF",
        bodyColor: "#E2F0E5",
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => `AQI: ${context.parsed.y}`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#668174",
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: 10,
        },
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: false,
        ticks: {
          color: "#668174",
        },
        grid: {
          color: "#E2EEE5",
        },
        title: {
          display: true,
          text: "US AQI",
          color: "#668174",
        },
      },
    },
  };

  return (
    <div className="h-80 w-full">
      <Line data={chartData} options={options} />
    </div>
  );
}

export default AQITrendChart;
