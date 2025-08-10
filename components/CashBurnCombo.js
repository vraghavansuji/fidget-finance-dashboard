'use client';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

export default function CashBurnCombo({ labels = [], burn = [], cash = [] }) {
  const ds = {
    labels,
    datasets: [
      {
        type: 'bar',
        label: 'Burn',
        data: burn,
        yAxisID: 'y1',
        borderWidth: 0,
      },
      {
        type: 'line',
        label: 'Cash',
        data: cash,
        yAxisID: 'y2',
        tension: 0.35,
        borderWidth: 2,
        pointRadius: 0,
      }
    ]
  };
  const opts = {
    responsive: true,
    plugins: { legend: { display: true }, tooltip: { mode: 'index', intersect: false } },
    scales: {
      x: { grid: { display: false } },
      y1: { position: 'left', ticks: { callback: v => `₹${Intl.NumberFormat('en-IN').format(v)}` } },
      y2: { position: 'right', grid: { drawOnChartArea: false }, ticks: { callback: v => `₹${Intl.NumberFormat('en-IN').format(v)}` } }
    }
  };
  return <Line data={ds} options={opts} className="!h-64" />;
}
