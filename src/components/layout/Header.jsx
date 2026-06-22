import { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogOut, Crown, Calculator, ChefHat, Sun, Moon } from 'lucide-react';
import { useAuth, ROLES } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';

const ROLE_ICON = {
  pemilik: Crown,
  akuntan: Calculator,
  admin:   ChefHat,
};

const ROLE_ICON_COLOR = {
  pemilik: 'bg-teal-100 text-teal-600 dark:bg-teal-900/50 dark:text-teal-400',
  akuntan: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400',
  admin:   'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400',
};

export default function Header({ title }) {
  const { user, role, switchRole, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handle(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  const ActiveIcon = ROLE_ICON[role] ?? Crown;

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 px-4 md:px-6 py-3 flex items-center justify-between gap-3 transition-colors duration-200">
      <div className="flex items-center gap-3">
        {title && (
          <h1 className="text-base font-bold text-slate-800 dark:text-slate-100 md:hidden">{title}</h1>
        )}
        <div className="hidden md:flex items-center gap-2">
          <span className="text-xl font-black text-teal-600">SPPG</span>
          <span className="text-xs bg-teal-600 text-white px-1.5 py-0.5 rounded-md font-bold">MBG</span>
        </div>
        {title && (
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 hidden md:block">/ {title}</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 shrink-0"
        >
          {theme === 'dark'
            ? <Sun size={16} className="text-amber-400" />
            : <Moon size={16} className="text-slate-500" />
          }
        </button>

        {/* User Dropdown */}
        <div className="relative" ref={ref}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl px-3 py-2 transition-colors duration-200"
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${ROLE_ICON_COLOR[role]}`}>
              <ActiveIcon size={14} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-none">{user?.nama}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-none mt-0.5">{ROLES[role]?.label}</p>
            </div>
            <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </button>

          {open && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-700 overflow-hidden animate-slide-down z-50">
              <div className="px-4 py-3 border-b border-slate-50 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Ganti Peran</p>
              </div>
              {Object.entries(ROLES).map(([key, r]) => {
                const Icon = ROLE_ICON[key] ?? Crown;
                return (
                  <button
                    key={key}
                    onClick={() => { switchRole(key); setOpen(false); navigate('/'); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-left ${role === key ? 'bg-teal-50 dark:bg-teal-900/30' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${ROLE_ICON_COLOR[key]}`}>
                      <Icon size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{r.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{r.deskripsi}</p>
                    </div>
                    {role === key && <span className="ml-auto w-2 h-2 bg-teal-500 rounded-full" />}
                  </button>
                );
              })}
              <div className="border-t border-slate-100 dark:border-slate-700">
                <button
                  onClick={() => { logout(); navigate('/login'); setOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-3 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 text-sm font-medium transition-colors"
                >
                  <LogOut size={15} /> Keluar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
