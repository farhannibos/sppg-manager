export default function StatCard({
  icon,
  label,
  value,
  sub,
  trend,
  color = 'teal',
  animate = false,
  className = '',
}) {
  const colorMap = {
    teal:    { bg: 'bg-teal-50 dark:bg-teal-900/30',       icon: 'bg-teal-100 dark:bg-teal-800/50 text-teal-600 dark:text-teal-400',     text: 'text-teal-700 dark:text-teal-400' },
    emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/30', icon: 'bg-emerald-100 dark:bg-emerald-800/50 text-emerald-600 dark:text-emerald-400', text: 'text-emerald-700 dark:text-emerald-400' },
    rose:    { bg: 'bg-rose-50 dark:bg-rose-900/30',       icon: 'bg-rose-100 dark:bg-rose-800/50 text-rose-600 dark:text-rose-400',     text: 'text-rose-700 dark:text-rose-400' },
    amber:   { bg: 'bg-amber-50 dark:bg-amber-900/30',     icon: 'bg-amber-100 dark:bg-amber-800/50 text-amber-600 dark:text-amber-400', text: 'text-amber-700 dark:text-amber-400' },
    indigo:  { bg: 'bg-indigo-50 dark:bg-indigo-900/30',   icon: 'bg-indigo-100 dark:bg-indigo-800/50 text-indigo-600 dark:text-indigo-400', text: 'text-indigo-700 dark:text-indigo-400' },
    slate:   { bg: 'bg-slate-50 dark:bg-slate-700/30',     icon: 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400', text: 'text-slate-700 dark:text-slate-300' },
  };

  const c = colorMap[color] ?? colorMap.teal;

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-2xl p-4 md:p-5 shadow-sm border border-white/80 dark:border-slate-700/50 transition-colors duration-200 ${animate ? 'animate-fade-in-up' : ''} ${className}`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${c.icon}`}>
          {icon}
        </div>
        {trend != null && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</p>
      <p className={`text-xl md:text-2xl font-bold tabular-nums ${c.text} leading-tight`}>{value}</p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{sub}</p>}
    </div>
  );
}
