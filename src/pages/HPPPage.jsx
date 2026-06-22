import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { useHPP } from '../hooks/useHPP';
import { formatRupiah, formatTanggalPendek, hariIni } from '../utils/formatters';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PageHeader from '../components/ui/PageHeader';
import { Calculator, TrendingUp, TrendingDown } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Legend, ReferenceLine
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 px-3 py-2.5 text-xs space-y-1">
      <p className="font-bold text-slate-600 dark:text-slate-300">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-semibold">
          {p.name}: {formatRupiah(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function HPPPage() {
  const { show: toast } = useToast();
  const { porsiHarian, simpanPorsiHarian, hitungHPP, dataGrafik, hppHariIni } = useHPP();
  const [form, setForm] = useState({
    tanggal: hariIni(),
    jumlahPorsi: hppHariIni?.jumlahPorsi?.toString() ?? '505',
    tarifBGN: hppHariIni?.tarifBGN?.toString() ?? '20000',
  });

  function set(f, v) { setForm(p => ({ ...p, [f]: v })); }

  const { totalBiaya, hpp, margin, totalUntung, untung } = hitungHPP(
    form.tanggal,
    Number(form.jumlahPorsi) || 0,
    Number(form.tarifBGN) || 0
  );

  function submit(e) {
    e.preventDefault();
    simpanPorsiHarian({
      tanggal: form.tanggal,
      jumlahPorsi: Number(form.jumlahPorsi),
      tarifBGN: Number(form.tarifBGN),
    });
    toast('Data HPP berhasil disimpan');
  }

  const grafikFormatted = dataGrafik.map(d => ({
    name: formatTanggalPendek(d.tanggal).split(' ').slice(0,2).join(' '),
    'HPP/porsi': d.hpp,
    'Tarif BGN': d.tarif,
    margin: d.margin,
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        title="HPP per Porsi"
        subtitle="Harga Pokok Produksi & profitabilitas dapur"
        icon={<Calculator size={20} />}
      />

      <Card className="animate-fade-in-up animate-delay-100">
        <h2 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Hitung HPP Hari Ini</h2>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input label="Tanggal" type="date" value={form.tanggal} onChange={e => set('tanggal', e.target.value)} />
            <Input label="Jumlah Porsi Dimasak" type="number" value={form.jumlahPorsi} onChange={e => set('jumlahPorsi', e.target.value)} placeholder="500" />
            <Input label="Tarif BGN per Porsi (Rp)" type="number" prefix="Rp" value={form.tarifBGN} onChange={e => set('tarifBGN', e.target.value)} placeholder="20000" />
          </div>
          <Button type="submit" size="md">Simpan Data Porsi</Button>
        </form>
      </Card>

      <div className={`rounded-2xl p-5 border-2 animate-fade-in-up animate-delay-200 ${untung ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700' : 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-700'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${untung ? 'bg-emerald-100 dark:bg-emerald-800/50' : 'bg-rose-100 dark:bg-rose-800/50'}`}>
            {untung ? '📈' : '📉'}
          </div>
          <div>
            <p className={`text-lg font-black ${untung ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
              Hari ini <span className="underline">{untung ? 'UNTUNG' : 'RUGI'}</span> {formatRupiah(Math.abs(margin))}/porsi
            </p>
            <p className={`text-sm ${untung ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              Total {untung ? 'keuntungan' : 'kerugian'}: {formatRupiah(Math.abs(totalUntung))}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Biaya Hari Ini', value: formatRupiah(totalBiaya), color: 'text-slate-700 dark:text-slate-200' },
            { label: 'HPP per Porsi', value: formatRupiah(Math.round(hpp)), color: 'text-slate-700 dark:text-slate-200' },
            { label: 'Tarif BGN', value: formatRupiah(Number(form.tarifBGN)||0), color: 'text-teal-700 dark:text-teal-400' },
            { label: 'Margin per Porsi', value: formatRupiah(Math.abs(Math.round(margin))), color: untung ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400' },
          ].map(item => (
            <div key={item.label} className="bg-white/70 dark:bg-slate-800/60 rounded-xl p-3">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">{item.label}</p>
              <p className={`font-bold text-sm tabular-nums ${item.color}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <Card className="animate-fade-in-up animate-delay-300">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-slate-800 dark:text-slate-100">Tren HPP vs Tarif BGN</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">7 hari terakhir</p>
          </div>
        </div>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={grafikFormatted} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false}
                tickFormatter={v => `${(v/1000).toFixed(0)}rb`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: '11px', paddingTop: '12px' }} />
              <Line type="monotone" dataKey="HPP/porsi" stroke="#ef4444" strokeWidth={2} dot={{ r: 3, strokeWidth: 0, fill: '#ef4444' }} />
              <Line type="monotone" dataKey="Tarif BGN" stroke="#0d9488" strokeWidth={2.5} strokeDasharray="6 3" dot={{ r: 3, strokeWidth: 0, fill: '#0d9488' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card padding={false} className="animate-fade-in-up animate-delay-400">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
          <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Riwayat HPP</p>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
          {[...porsiHarian].sort((a,b)=>b.tanggal.localeCompare(a.tanggal)).map(p => {
            const { hpp: h, margin: m, untung: u } = hitungHPP(p.tanggal, p.jumlahPorsi, p.tarifBGN);
            return (
              <div key={p.id} className="flex items-center gap-3 px-4 py-3">
                <div className={`w-2 h-8 rounded-full shrink-0 ${u ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{formatTanggalPendek(p.tanggal)}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{p.jumlahPorsi} porsi • HPP {formatRupiah(Math.round(h))}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold tabular-nums ${u ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {u ? '+' : '-'}{formatRupiah(Math.abs(Math.round(m)))}/porsi
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">Tarif {formatRupiah(p.tarifBGN)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
