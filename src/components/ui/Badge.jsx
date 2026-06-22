export default function Badge({ children, variant = 'default', size = 'md' }) {
  const variants = {
    default:  'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300',
    success:  'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400',
    danger:   'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400',
    warning:  'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400',
    info:     'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400',
    primary:  'bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-400',
    violet:   'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-400',
  };
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };
  return (
    <span className={`inline-flex items-center gap-1 font-semibold rounded-full ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
}
