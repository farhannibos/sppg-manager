export default function Select({ label, id, options = [], className = '', error, ...props }) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={selectId} className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`
          w-full rounded-xl border border-slate-200 dark:border-slate-600
          bg-white dark:bg-slate-700
          px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100
          focus:outline-none focus:ring-2 focus:ring-teal-400 dark:focus:ring-teal-500
          focus:border-teal-400 dark:focus:border-teal-500
          transition-all duration-150 appearance-none cursor-pointer
          ${error ? 'border-rose-400 focus:ring-rose-400' : ''}
        `}
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2364748b' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
}
