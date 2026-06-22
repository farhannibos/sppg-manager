import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Wallet, Calculator, CreditCard, PieChart,
  Package, UtensilsCrossed, Truck, FileCheck, ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ALL_MENU = [
  { key: 'dashboard',  path: '/',           icon: LayoutDashboard,   label: 'Dashboard',      group: 'umum' },
  { key: 'kas',        path: '/kas',         icon: Wallet,            label: 'Kas Harian',     group: 'keuangan' },
  { key: 'hpp',        path: '/hpp',         icon: Calculator,        label: 'HPP per Porsi',  group: 'keuangan' },
  { key: 'piutang',    path: '/piutang',     icon: CreditCard,        label: 'Piutang BGN',    group: 'keuangan' },
  { key: 'bagi-hasil', path: '/bagi-hasil',  icon: PieChart,          label: 'Bagi Hasil',     group: 'keuangan' },
  { key: 'stok',       path: '/stok',        icon: Package,           label: 'Stok Bahan',     group: 'operasional' },
  { key: 'menu',       path: '/menu',        icon: UtensilsCrossed,   label: 'Menu & Porsi',   group: 'operasional' },
  { key: 'pengiriman', path: '/pengiriman',  icon: Truck,             label: 'Pengiriman',     group: 'operasional' },
  { key: 'bukti',      path: '/bukti',       icon: FileCheck,         label: 'Bukti Terima',   group: 'operasional' },
];

const GROUP_LABELS = { umum: 'Umum', keuangan: 'Keuangan', operasional: 'Operasional' };

export default function Sidebar() {
  const { hasAccess } = useAuth();
  const allowed = ALL_MENU.filter(m => hasAccess(m.key));
  const groups = ['umum', 'keuangan', 'operasional'];

  return (
    <aside className="hidden md:flex flex-col w-60 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 min-h-screen shrink-0 transition-colors duration-200">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center shadow-sm shadow-teal-300 dark:shadow-teal-900">
            <span className="text-white font-black text-sm">SP</span>
          </div>
          <div>
            <p className="font-black text-slate-800 dark:text-slate-100 text-sm leading-none">SPPG Manager</p>
            <p className="text-xs text-teal-600 dark:text-teal-400 font-medium mt-0.5">Makan Bergizi Gratis</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {groups.map(g => {
          const items = allowed.filter(m => m.group === g);
          if (!items.length) return null;
          return (
            <div key={g} className="mb-5">
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2 mb-2">
                {GROUP_LABELS[g]}
              </p>
              <div className="flex flex-col gap-0.5">
                {items.map(({ path, icon: Icon, label }) => (
                  <NavLink
                    key={path}
                    to={path}
                    end={path === '/'}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                      ${isActive
                        ? 'bg-teal-600 text-white shadow-sm shadow-teal-300 dark:shadow-teal-900/50'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon size={17} />
                        <span className="flex-1">{label}</span>
                        {!isActive && <ChevronRight size={13} className="opacity-0 group-hover:opacity-40 transition-opacity" />}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800">
        <p className="text-xs text-slate-400 dark:text-slate-500 text-center">v1.0.0 — Data Demo</p>
      </div>
    </aside>
  );
}
