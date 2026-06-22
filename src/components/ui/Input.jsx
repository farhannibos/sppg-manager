export default function Input({
  label,
  id,
  hint,
  error,
  prefix,
  type = 'text',
  className = '',
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-sm font-semibold text-slate-500 dark:text-slate-400 pointer-events-none select-none">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          type={type}
          className={`
            w-full rounded-xl border border-slate-200 dark:border-slate-600
            bg-white dark:bg-slate-700
            px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400
            dark:focus:ring-teal-500 dark:focus:border-teal-500
            transition-all duration-150
            ${prefix ? 'pl-8' : ''}
            ${error ? 'border-rose-400 focus:ring-rose-400' : ''}
          `}
          {...props}
        />
      </div>
      {hint && !error && <p className="text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
      {error && <p className="text-xs text-rose-500 dark:text-rose-400">{error}</p>}
    </div>
  );
}
