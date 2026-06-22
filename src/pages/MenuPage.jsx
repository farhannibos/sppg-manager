import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { useMenu } from '../hooks/useMenu';
import { formatTanggalPendek, formatHari, hariIni } from '../utils/formatters';
import Button from '../components/ui/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function MenuPage() {
  const { show: toast } = useToast();
  const { menuHarian, menuUntukTanggal, simpan } = useMenu();
  const today = hariIni();

  const [tanggal, setTanggal] = useState(today);
  const existing = menuUntukTanggal(tanggal);

  const [menuText, setMenuText] = useState(existing?.menu ?? '');
  const [porsi, setPorsi]       = useState(existing?.jumlahPorsiRencana?.toString() ?? '500');

  function geserHari(delta) {
    const d = new Date(tanggal + 'T00:00:00');
    d.setDate(d.getDate() + delta);
    const next = d.toISOString().slice(0, 10);
    const m = menuUntukTanggal(next);
    setTanggal(next);
    setMenuText(m?.menu ?? '');
    setPorsi(m?.jumlahPorsiRencana?.toString() ?? '500');
  }

  function pilihTanggal(val) {
    const m = menuUntukTanggal(val);
    setTanggal(val);
    setMenuText(m?.menu ?? '');
    setPorsi(m?.jumlahPorsiRencana?.toString() ?? '500');
  }

  function submit(e) {
    e.preventDefault();
    if (!menuText.trim()) return;
    simpan({ tanggal, menu: menuText, jumlahPorsiRencana: Number(porsi) || 0 });
    toast('Menu berhasil disimpan');
  }

  const items = menuText.split(',').map(s => s.trim()).filter(Boolean);
  const isToday = tanggal === today;

  return (
    <div className="space-y-5">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-800 dark:text-slate-100">Menu Harian</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Rencanakan masakan dapur</p>
        </div>
        <div className="flex items-center gap-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-1">
          <button
            onClick={() => geserHari(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"
          >
            <ChevronLeft size={16} />
          </button>
          <input
            type="date"
            value={tanggal}
            onChange={e => pilihTanggal(e.target.value)}
            className="text-xs font-semibold text-slate-700 dark:text-slate-200 bg-transparent border-0 focus:outline-none cursor-pointer w-28 text-center"
          />
          <button
            onClick={() => geserHari(1)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <form onSubmit={submit}>
        <div className={`rounded-2xl border-2 p-4 ${
          isToday
            ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700'
            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className={`text-xs font-bold uppercase tracking-wide ${isToday ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500'}`}>
                {isToday ? 'Hari ini' : formatTanggalPendek(tanggal)}
              </p>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{formatHari(tanggal)}</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={porsi}
                onChange={e => setPorsi(e.target.value)}
                className={`w-20 text-2xl font-black text-right bg-transparent border-0 focus:outline-none tabular-nums ${
                  isToday ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-slate-200'
                }`}
              />
              <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">porsi</span>
            </div>
          </div>

          <textarea
            value={menuText}
            onChange={e => setMenuText(e.target.value)}
            rows={3}
            placeholder={"Tulis menu hari ini, pisahkan dengan koma\ncth: Nasi, Ayam goreng, Tempe orek, Sayur sop, Pisang"}
            className={`w-full rounded-xl border px-4 py-3 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 resize-none transition-all ${
              isToday
                ? 'bg-white dark:bg-slate-800 border-amber-200 dark:border-amber-700 focus:ring-amber-400 text-slate-800 dark:text-slate-100'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 focus:ring-teal-400 text-slate-800 dark:text-slate-100'
            }`}
          />

          {items.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {items.map((item, i) => (
                <span key={i} className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                  isToday
                    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-700'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                }`}>
                  {item}
                </span>
              ))}
              <span className="text-xs text-slate-400 dark:text-slate-500 self-center ml-1">{items.length} item</span>
            </div>
          )}

          <button
            type="submit"
            className={`w-full mt-4 py-3 font-bold text-sm rounded-xl text-white transition-colors ${
              isToday ? 'bg-amber-500 hover:bg-amber-600' : 'bg-teal-600 hover:bg-teal-700'
            }`}
          >
            Simpan Menu
          </button>
        </div>
      </form>

      {menuHarian.length > 0 && (
        <div>
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Riwayat</p>
          <div className="space-y-2">
            {menuHarian.map(m => (
              <button
                key={m.id}
                onClick={() => pilihTanggal(m.tanggal)}
                className="w-full bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 px-4 py-3 text-left hover:border-slate-300 dark:hover:border-slate-500 hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{formatTanggalPendek(m.tanggal)}</p>
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400">{m.jumlahPorsiRencana.toLocaleString('id-ID')} porsi</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {m.menu.split(',').map((item, i) => (
                    <span key={i} className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full">{item.trim()}</span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
