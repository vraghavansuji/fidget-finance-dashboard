import Header from '../components/Header';
import KPI from '../components/KPI';
import TrendMini from '../components/TrendMini';
import { snapshot, topCustomers } from '../data/sampleData';
import { useState } from 'react';

const formatINR = (num) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(num);

export default function Home() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? topCustomers
    : topCustomers.filter((c) => c.tier === filter);

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-fuchsia-50 to-amber-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Header />

        {/* KPI row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {/* MRR */}
          <KPI
            title="MRR"
            value={`₹${formatINR(snapshot.mrr)}`}
            hint="Monthly Recurring Revenue"
            badge="+5% WoW"
            chartData={snapshot.mrrTrend}
            color="pink"
          />

          {/* ARR */}
          <KPI
            title="ARR"
            value={`₹${formatINR(snapshot.arr)}`}
            hint="Annual Recurring Revenue"
            badge="+8% WoW"
            chartData={snapshot.arrTrend}
            color="green"
          />

          {/* Runway */}
          <KPI
            title="Runway"
            value={`${snapshot.runwayMonths} months`}
            hint="At current burn"
            chartData={snapshot.runwayTrend}
            color="blue"
          />
        </section>

        {/* Cash vs Burn */}
        <section className="mt-6 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 p-4">
          <div className="mb-2 text-sm text-slate-500">Liquidity</div>
          <div className="text-lg font-semibold mb-4">Cash vs Burn</div>
          <TrendMini
            type="bar"
            labels={['Cash', 'Burn']}
            data={[snapshot.cash, snapshot.burn]}
            backgroundColors={['#3b82f6', '#f97316']} // blue, orange
          />
        </section>

        {/* Customers */}
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-xl bg-white shadow-sm border border-slate-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-sm text-slate-500">Top customers</div>
                <div className="text-lg font-semibold">MRR contributors</div>
              </div>
              <div className="flex items-center gap-2">
                {['All', 'Enterprise', 'Mid-Market', 'SMB'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className={`px-3 py-1 rounded-md text-sm border ${
                      filter === t
                        ? 'bg-indigo-500 text-white border-indigo-500'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y">
              {filtered.map((c) => (
                <div
                  key={c.name}
                  className="py-3 flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-slate-500">
                      {c.tier} · since {c.since}
                    </div>
                  </div>
                  <div className="font-semibold">
                    ₹{formatINR(c.mrr)}
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="py-8 text-center text-slate-500 text-sm">
                  No customers in this segment.
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          <aside className="rounded-xl bg-white shadow-sm border border-slate-100 p-4">
            <div className="text-sm text-slate-500">Notes</div>
            <div className="text-lg font-semibold mb-2">Today’s highlights</div>
            <ul className="list-disc ml-5 space-y-2 text-slate-700">
              <li>ARR crossed ₹{formatINR(9400000)} milestone 🎉</li>
              <li>
                Burn steady at ₹{formatINR(snapshot.burn)}; runway ≈{' '}
                {snapshot.runwayMonths} months
              </li>
              <li>Enterprise pipeline up 8% WoW</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}