'use client';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function MrrAreaChart({ labels = [], data = [] }) {
  const ds = {
    labels,
    datasets: [
      {
        label: 'MRR',
        data,
        fill: true,
        tension: 0.35,
        borderWidth: 2,
      }
    ]
  };
  const opts = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
    scales: {
      x: { grid: { display: false } },
      y: { ticks: { callback: v => `₹${Intl.NumberFormat('en-IN').format(v)}` } }
    },
    elements: { point: { radius: 0 } }
  };
  return <Line data={ds} options={opts} className="!h-64" />;
}
