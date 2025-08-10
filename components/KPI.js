import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function KPI({ title, value, hint, badge, chartData, color }) {
  const colorMap = {
    pink: { bg: 'rgba(236,72,153,0.2)', border: 'rgba(236,72,153,1)' },
    green: { bg: 'rgba(34,197,94,0.2)', border: 'rgba(34,197,94,1)' },
    blue: { bg: 'rgba(59,130,246,0.2)', border: 'rgba(59,130,246,1)' },
  };

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-500">{hint}</div>
          <div className="text-2xl font-bold">{value}</div>
        </div>
        {badge && (
          <span className="px-2 py-1 text-xs rounded-full bg-emerald-100 text-emerald-800">
            {badge}
          </span>
        )}
      </div>

      {chartData && (
        <div className="mt-3 h-24">
          <Line
            data={{
              labels: chartData.map((_, i) => i + 1),
              datasets: [
                {
                  data: chartData,
                  backgroundColor: colorMap[color]?.bg,
                  borderColor: colorMap[color]?.border,
                  borderWidth: 2,
                  fill: true,
                  tension: 0.4,
                },
              ],
            }}
            options={{
              plugins: { legend: { display: false } },
              responsive: true,
              maintainAspectRatio: false,
              scales: { x: { display: false }, y: { display: false } },
            }}
          />
        </div>
      )}
    </div>
  );
}