export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  className = '',
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-150 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:   'bg-teal-600 text-white hover:bg-teal-700 shadow-sm shadow-teal-200 dark:shadow-teal-900/30',
    secondary: 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-400 border border-teal-200 dark:border-teal-700 hover:bg-teal-50 dark:hover:bg-slate-600',
    danger:    'bg-rose-500 text-white hover:bg-rose-600 shadow-sm shadow-rose-200 dark:shadow-rose-900/30',
    ghost:     'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700',
    success:   'bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm shadow-emerald-200 dark:shadow-emerald-900/30',
    outline:   'border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700',
  };

  const sizes = {
    sm:  'px-3 py-1.5 text-sm',
    md:  'px-4 py-2.5 text-sm',
    lg:  'px-5 py-3.5 text-base',
    xl:  'px-6 py-4 text-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
