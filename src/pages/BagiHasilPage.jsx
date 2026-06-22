import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { useBagiHasil } from '../hooks/useBagiHasil';
import { formatRupiah, formatRupiahCompact } from '../utils/formatters';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import Modal from '../components/ui/Modal';
import { PieChart as PieIcon, Plus, Trash2, Calculator } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#0d9488', '#6366f1', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function BagiHasilPage() {
  const { show: toast } = useToast();
  const { partner, periodeLaba, tambahPartner, hapusPartner, tambahPeriodeLaba, hitungBagiHasil, totalPersentase, valid } = useBagiHasil();

  const [modalPartner, setModalPartner] = useState(false);
  const [modalPeriode, setModalPeriode] = useState(false);
  const [formPartner, setFormPartner] = useState({ nama: '', persentase: '' });
  const [formPeriode, setFormPeriode] = useState({ periode: '', totalProfit: '', cicilanUtang: '0' });
  const [activePeriode, setActivePeriode] = useState(periodeLaba[1]?.id ?? periodeLaba[0]?.id);

  const periode = periodeLaba.find(p => p.id === activePeriode) ?? periodeLaba[0];
  const hasil = periode ? hitungBagiHasil(periode.totalProfit, periode.cicilanUtang) : [];
  const profitBersih = periode ? Math.max(0, periode.totalProfit - periode.cicilanUtang) : 0;

  const pieData = hasil.map(p => ({ name: p.nama, value: p.persentase }));

  function submitPartner(e) {
    e.preventDefault();
    if (!formPartner.nama || !formPartner.persentase) return;
    tambahPartner({ nama: formPartner.nama, persentase: Number(formPartner.persentase) });
    toast('Partner berhasil ditambahkan');
    setFormPartner({ nama: '', persentase: '' });
    setModalPartner(false);
  }

  function submitPeriode(e) {
    e.preventDefault();
    if (!formPeriode.periode || !formPeriode.totalProfit) return;
    const newP = { periode: formPeriode.periode, totalProfit: Number(formPeriode.totalProfit), cicilanUtang: Number(formPeriode.cicilanUtang) || 0 };
    tambahPeriodeLaba(newP);
    toast('Periode laba berhasil ditambahkan');
    setFormPeriode({ periode: '', totalProfit: '', cicilanUtang: '0' });
    setModalPeriode(false);
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Bagi Hasil"
        subtitle="Pembagian keuntungan antar partner"
        icon={<PieIcon size={20} />}
      />

      <Card className="animate-fade-in-up animate-delay-100">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-slate-800 dark:text-slate-100">Pilih Periode</h2>
          <Button size="sm" variant="outline" onClick={() => setModalPeriode(true)}>
            <Plus size={13} /> Periode Baru
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {periodeLaba.map(p => (
            <button
              key={p.id}
              onClick={() => setActivePeriode(p.id)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                activePeriode === p.id
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'
                  : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-500'
              }`}
            >
              {p.periode}
            </button>
          ))}
        </div>
      </Card>

      {periode && (
        <Card className="animate-fade-in-up animate-delay-150">
          <div className="flex items-center gap-2 mb-4">
            <Calculator size={16} className="text-teal-600 dark:text-teal-400" />
            <h2 className="font-bold text-slate-800 dark:text-slate-100">Kalkulasi — {periode.periode}</h2>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Total Profit</p>
              <p className="font-bold text-slate-800 dark:text-slate-100 text-sm tabular-nums">{formatRupiahCompact(periode.totalProfit)}</p>
            </div>
            <div className="bg-rose-50 dark:bg-rose-900/30 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Cicilan Utang</p>
              <p className="font-bold text-rose-700 dark:text-rose-400 text-sm tabular-nums">-{formatRupiahCompact(periode.cicilanUtang)}</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/30 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Profit Bersih</p>
              <p className="font-bold text-emerald-700 dark:text-emerald-400 text-sm tabular-nums">{formatRupiahCompact(profitBersih)}</p>
            </div>
          </div>

          {valid ? (
            <div className="space-y-2">
              {hasil.map((h, i) => (
                <div key={h.id} className="flex items-center gap-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl px-3 py-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: COLORS[i % COLORS.length] }}>
                    {h.nama.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{h.nama}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{h.persentase}% bagian</p>
                  </div>
                  <p className="font-black text-teal-700 dark:text-teal-400 tabular-nums">{formatRupiah(h.bagian)}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-amber-50 dark:bg-amber-900/30 rounded-xl p-3 text-center">
              <p className="text-amber-700 dark:text-amber-400 text-sm font-medium">⚠️ Total persentase {totalPersentase}% (harus 100%)</p>
            </div>
          )}

          {valid && (
            <div className="h-40 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value">
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      )}

      <Card className="animate-fade-in-up animate-delay-300">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-slate-800 dark:text-slate-100">Daftar Partner</h2>
            <p className={`text-xs font-medium mt-0.5 ${valid ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              Total: {totalPersentase}% {valid ? '✓' : '(harus 100%)'}
            </p>
          </div>
          <Button size="sm" variant="outline" onClick={() => setModalPartner(true)}>
            <Plus size={13} /> Partner
          </Button>
        </div>
        <div className="space-y-2">
          {partner.map((p, i) => (
            <div key={p.id} className="flex items-center gap-3 py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }}>
                {p.nama.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{p.nama}</p>
              </div>
              <Badge variant="primary">{p.persentase}%</Badge>
              <button onClick={() => { hapusPartner(p.id); toast('Partner dihapus', 'info'); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={modalPartner} onClose={() => setModalPartner(false)} title="Tambah Partner">
        <form onSubmit={submitPartner} className="space-y-4">
          <Input label="Nama Partner" value={formPartner.nama} onChange={e => setFormPartner(p=>({...p,nama:e.target.value}))} placeholder="cth: Pak Harto" required />
          <Input label="Persentase Bagian (%)" type="number" value={formPartner.persentase} onChange={e => setFormPartner(p=>({...p,persentase:e.target.value}))} placeholder="50" min="1" max="100" required />
          <Button type="submit" fullWidth size="lg">Simpan Partner</Button>
        </form>
      </Modal>

      <Modal open={modalPeriode} onClose={() => setModalPeriode(false)} title="Tambah Periode Laba">
        <form onSubmit={submitPeriode} className="space-y-4">
          <Input label="Nama Periode" value={formPeriode.periode} onChange={e => setFormPeriode(p=>({...p,periode:e.target.value}))} placeholder="cth: Q3 2026 (Jul–Sep)" required />
          <Input label="Total Profit (Rp)" type="number" prefix="Rp" value={formPeriode.totalProfit} onChange={e => setFormPeriode(p=>({...p,totalProfit:e.target.value}))} placeholder="20000000" required />
          <Input label="Cicilan Utang (Rp)" type="number" prefix="Rp" value={formPeriode.cicilanUtang} onChange={e => setFormPeriode(p=>({...p,cicilanUtang:e.target.value}))} placeholder="5000000" />
          <Button type="submit" fullWidth size="lg">Simpan Periode</Button>
        </form>
      </Modal>
    </div>
  );
}
