import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);

export default function TrendMini({
  type = 'line',
  labels,
  data,
  points,
  backgroundColors,
}) {
  // If 'points' prop exists, use it; otherwise, use 'data' prop
  const chartLabels = labels || points?.map((_, i) => i + 1) || [];
  const chartData = points || data || [];

  const datasetConfig =
    type === 'bar'
      ? {
          backgroundColor:
            backgroundColors || ['rgba(59,130,246,0.5)', 'rgba(239,68,68,0.5)'], // default blue & red
          borderColor:
            backgroundColors || ['rgba(59,130,246,1)', 'rgba(239,68,68,1)'],
          borderWidth: 1,
        }
      : {
          borderColor: 'rgba(236,72,153,1)', // pink
          backgroundColor: 'rgba(236,72,153,0.2)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        };

  const chartConfig = {
    labels: chartLabels,
    datasets: [
      {
        data: chartData,
        ...datasetConfig,
      },
    ],
  };

  const chartOptions = {
    plugins: { legend: { display: false } },
    responsive: true,
    maintainAspectRatio: false,
    scales: { x: { display: false }, y: { display: false } },
  };

  return (
    <div className="h-24">
      {type === 'bar' ? (
        <Bar data={chartConfig} options={chartOptions} />
      ) : (
        <Line data={chartConfig} options={chartOptions} />
      )}
    </div>
  );
}