import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import Header from './Header';

const PAGE_TITLES = {
  '/':            'Dashboard',
  '/kas':         'Kas Harian',
  '/hpp':         'HPP per Porsi',
  '/piutang':     'Piutang BGN',
  '/bagi-hasil':  'Bagi Hasil',
  '/stok':        'Stok Bahan',
  '/menu':        'Menu & Porsi',
  '/pengiriman':  'Pengiriman',
  '/bukti':       'Bukti Terima',
};

export default function AppLayout({ children }) {
  const { pathname } = useLocation();
  const title = PAGE_TITLES[pathname] ?? '';

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title={title} />

        <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
