import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Wallet, Calculator, CreditCard, PieChart,
  Package, UtensilsCrossed, Truck, FileCheck,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ALL_MENU = [
  { key: 'dashboard',  path: '/',           icon: LayoutDashboard,  label: 'Dashboard' },
  { key: 'kas',        path: '/kas',         icon: Wallet,           label: 'Kas' },
  { key: 'hpp',        path: '/hpp',         icon: Calculator,       label: 'HPP' },
  { key: 'piutang',    path: '/piutang',     icon: CreditCard,       label: 'Piutang' },
  { key: 'bagi-hasil', path: '/bagi-hasil',  icon: PieChart,         label: 'Bagi Hasil' },
  { key: 'stok',       path: '/stok',        icon: Package,          label: 'Stok' },
  { key: 'menu',       path: '/menu',        icon: UtensilsCrossed,  label: 'Menu' },
  { key: 'pengiriman', path: '/pengiriman',  icon: Truck,            label: 'Kirim' },
  { key: 'bukti',      path: '/bukti',       icon: FileCheck,        label: 'Bukti' },
];

export default function BottomNav() {
  const { hasAccess } = useAuth();
  const allowed = ALL_MENU.filter(m => hasAccess(m.key));

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-lg dark:shadow-slate-900/50 transition-colors duration-200">
      <div className="flex overflow-x-auto scrollbar-none scroll-smooth">
        {allowed.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex-none w-[68px] flex flex-col items-center gap-1 py-2.5 transition-colors shrink-0
              ${isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500 active:text-slate-600'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`relative p-1.5 rounded-xl transition-all ${isActive ? 'bg-teal-50 dark:bg-teal-900/40' : ''}`}>
                  <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                  {isActive && (
                    <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-teal-500 rounded-full" />
                  )}
                </div>
                <span className={`text-[9px] font-semibold truncate w-full text-center px-0.5 ${isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
