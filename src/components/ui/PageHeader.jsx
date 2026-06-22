export default function PageHeader({ title, subtitle, action, icon }) {
  return (
    <div className="flex items-center justify-between mb-5 animate-fade-in-up">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white text-lg shadow-sm shadow-teal-300 dark:shadow-teal-900/50">
            {icon}
          </div>
        )}
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-tight">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
