import ThemeToggle from './ThemeToggle';

export default function Header() {
  const today = new Date().toLocaleDateString('en-IN', {
    year: 'numeric', month: 'short', day: '2-digit'
  });

  return (
    <header className="relative overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <div className="relative z-10 flex items-center justify-between p-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 grid place-items-center text-white font-black shadow">
            S
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100">SpinAI Labs — CFO Dashboard</h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Series D · Digital Fidget Spinners for AI Agents</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400">As of</span>
          <span className="rounded-full bg-slate-50 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            {today}
          </span>
          <span className="rounded-full bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Daily View
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
