import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { usePiutang } from '../hooks/usePiutang';
import { formatRupiah, formatRupiahCompact, formatTanggalPendek, hariIni } from '../utils/formatters';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import Modal from '../components/ui/Modal';
import StatCard from '../components/ui/StatCard';
import { CreditCard, Plus, CheckCircle, Clock } from 'lucide-react';

const emptyForm = {
  periodePenagihan: '',
  jumlahPorsi: '',
  nilaiTagihan: '',
  tanggalKirimInvoice: hariIni(),
  status: 'belum',
};

export default function PiutangPage() {
  const { show: toast } = useToast();
  const { piutang, totalBelumDibayar, totalLunas, tambah, ubahStatus } = usePiutang();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function set(f, v) { setForm(p => ({ ...p, [f]: v })); }

  function validate() {
    const e = {};
    if (!form.periodePenagihan.trim()) e.periodePenagihan = 'Periode wajib diisi';
    if (!form.jumlahPorsi || Number(form.jumlahPorsi) <= 0) e.jumlahPorsi = 'Jumlah porsi wajib diisi';
    if (!form.nilaiTagihan || Number(form.nilaiTagihan) <= 0) e.nilaiTagihan = 'Nilai tagihan wajib diisi';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    tambah({ ...form, jumlahPorsi: Number(form.jumlahPorsi), nilaiTagihan: Number(form.nilaiTagihan) });
    toast('Tagihan berhasil ditambahkan');
    setForm(emptyForm);
    setModal(false);
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Piutang BGN"
        subtitle="Tagihan yang belum dibayar pemerintah"
        icon={<CreditCard size={20} />}
        action={
          <Button onClick={() => setModal(true)} size="md">
            <Plus size={16} /> Tambah
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <StatCard icon="⏳" label="Belum Dibayar" value={formatRupiahCompact(totalBelumDibayar)} sub="masih di BGN" color="rose"    animate className="animate-delay-100" />
        <StatCard icon="✅" label="Sudah Lunas"   value={formatRupiahCompact(totalLunas)}        sub="sudah cair"  color="emerald" animate className="animate-delay-150" />
      </div>

      {totalBelumDibayar > 0 && (
        <div className="bg-rose-50 dark:bg-rose-900/20 border-2 border-rose-200 dark:border-rose-700 rounded-2xl p-4 animate-fade-in-up animate-delay-200">
          <div className="flex items-center gap-2 mb-1">
            <Clock size={16} className="text-rose-600 dark:text-rose-400" />
            <p className="font-bold text-rose-700 dark:text-rose-400 text-sm">Uang nyangkut di BGN</p>
          </div>
          <p className="text-2xl font-black text-rose-700 dark:text-rose-400 tabular-nums">{formatRupiah(totalBelumDibayar)}</p>
          <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
            {piutang.filter(p => p.status === 'belum').length} tagihan belum dibayar
          </p>
        </div>
      )}

      <Card padding={false} className="animate-fade-in-up animate-delay-300">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
          <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Daftar Tagihan</p>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
          {piutang.map(p => (
            <div key={p.id} className="p-4">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100">{p.periodePenagihan}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Invoice dikirim: {formatTanggalPendek(p.tanggalKirimInvoice)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-800 dark:text-slate-100 tabular-nums text-sm">{formatRupiah(p.nilaiTagihan)}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{p.jumlahPorsi.toLocaleString('id-ID')} porsi</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {p.status === 'belum' ? (
                    <>
                      <Badge variant="danger">
                        <Clock size={10} /> Belum Dibayar
                      </Badge>
                      {p.telatHari > 0 && (
                        <span className="text-xs text-rose-500 dark:text-rose-400 font-medium">
                          Telat {p.telatHari} hari
                        </span>
                      )}
                    </>
                  ) : (
                    <Badge variant="success">
                      <CheckCircle size={10} /> Lunas
                    </Badge>
                  )}
                </div>
                {p.status === 'belum' && (
                  <Button
                    size="sm"
                    variant="success"
                    onClick={() => { ubahStatus(p.id, 'lunas'); toast('Tagihan ditandai lunas'); }}
                  >
                    <CheckCircle size={13} /> Tandai Lunas
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={modal} onClose={() => { setModal(false); setErrors({}); }} title="Tambah Tagihan BGN">
        <form onSubmit={submit} className="space-y-4">
          <Input
            label="Periode Penagihan"
            value={form.periodePenagihan}
            onChange={e => set('periodePenagihan', e.target.value)}
            placeholder="cth: Mei 2026"
            error={errors.periodePenagihan}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Jumlah Porsi"
              type="number"
              value={form.jumlahPorsi}
              onChange={e => set('jumlahPorsi', e.target.value)}
              placeholder="9800"
              error={errors.jumlahPorsi}
            />
            <Input
              label="Nilai Tagihan (Rp)"
              type="number"
              prefix="Rp"
              value={form.nilaiTagihan}
              onChange={e => set('nilaiTagihan', e.target.value)}
              placeholder="196000000"
              error={errors.nilaiTagihan}
            />
          </div>
          <Input
            label="Tanggal Kirim Invoice"
            type="date"
            value={form.tanggalKirimInvoice}
            onChange={e => set('tanggalKirimInvoice', e.target.value)}
          />
          <Select
            label="Status"
            value={form.status}
            onChange={e => set('status', e.target.value)}
            options={[
              { value: 'belum', label: 'Belum Dibayar' },
              { value: 'lunas', label: 'Sudah Lunas' },
            ]}
          />
          <Button type="submit" fullWidth size="lg">Simpan Tagihan</Button>
        </form>
      </Modal>
    </div>
  );
}
