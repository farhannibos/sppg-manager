import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { useTransactions } from '../hooks/useTransactions';
import { formatRupiah, formatRupiahCompact, formatTanggalPendek, KATEGORI_LABEL, KATEGORI_COLOR, hariIni } from '../utils/formatters';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Badge from '../components/ui/Badge';
import PageHeader from '../components/ui/PageHeader';
import Modal from '../components/ui/Modal';
import StatCard from '../components/ui/StatCard';
import { Plus, ArrowUpRight, ArrowDownRight, Trash2, Wallet, Upload, FileText, Search, Edit2, BarChart2 } from 'lucide-react';

const KATEGORI_OPTIONS = [
  { value: 'bahan_baku',  label: 'Bahan Baku' },
  { value: 'gaji',        label: 'Gaji Karyawan' },
  { value: 'gas_listrik', label: 'Gas & Listrik' },
  { value: 'transport',   label: 'Transport' },
  { value: 'lain_lain',   label: 'Lain-lain' },
];

const SATUAN_OPTIONS = [
  { value: 'kg',     label: 'kg' },
  { value: 'liter',  label: 'liter' },
  { value: 'pcs',    label: 'pcs' },
  { value: 'tabung', label: 'tabung' },
  { value: 'bungkus',label: 'bungkus' },
];

function FormBody({ f, setF, err }) {
  return (
    <>
      <Input label="Tanggal" type="date" value={f.tanggal} onChange={e => setF('tanggal', e.target.value)} required />

      <div>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Jenis Transaksi</p>
        <div className="grid grid-cols-2 gap-2">
          {['masuk', 'keluar'].map(j => (
            <button key={j} type="button" onClick={() => setF('jenis', j)}
              className={`py-3 rounded-xl font-semibold text-sm border-2 transition-all ${
                f.jenis === j
                  ? j === 'masuk' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'border-rose-500 bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'
                  : 'border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500'
              }`}>
              {j === 'masuk' ? '↑ Uang Masuk' : '↓ Uang Keluar'}
            </button>
          ))}
        </div>
      </div>

      <Select label="Kategori" value={f.kategori} onChange={e => setF('kategori', e.target.value)} options={KATEGORI_OPTIONS} />
      <Input label="Nama Supplier" value={f.keterangan} onChange={e => setF('keterangan', e.target.value)} placeholder="cth: Toko Makmur" error={err.keterangan} />
      <Input label="Nominal (Rp)" type="number" prefix="Rp" value={f.nominal} onChange={e => setF('nominal', e.target.value)} placeholder="0" error={err.nominal} />

      <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Opsional — Detail Barang</p>
        <div className="space-y-3">
          <Input label="Nama Barang" value={f.namaBarang} onChange={e => setF('namaBarang', e.target.value)} placeholder="cth: Beras" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Jumlah" type="number" value={f.jumlah} onChange={e => setF('jumlah', e.target.value)} placeholder="0" />
            <Select label="Satuan" value={f.satuan} onChange={e => setF('satuan', e.target.value)} options={SATUAN_OPTIONS} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Upload Nota</p>
            <label className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${f.notaFile ? 'border-teal-400 bg-teal-50 dark:bg-teal-900/20' : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 bg-slate-50 dark:bg-slate-700/50'}`}>
              <input type="file" accept="image/*,.pdf" className="hidden" onChange={e => setF('notaFile', e.target.files[0] || null)} />
              {f.notaFile
                ? <><FileText size={18} className="text-teal-600 dark:text-teal-400 shrink-0" /><span className="text-sm text-teal-700 dark:text-teal-400 font-medium truncate">{f.notaFile.name}</span></>
                : <><Upload size={18} className="text-slate-400 shrink-0" /><span className="text-sm text-slate-400">Pilih foto atau PDF nota</span></>
              }
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

const empty = { tanggal: hariIni(), jenis: 'keluar', kategori: 'bahan_baku', keterangan: '', nominal: '', namaBarang: '', jumlah: '', satuan: 'kg', notaFile: null };

export default function KasPage() {
  const [filterDari, setFilterDari]         = useState('');
  const [filterSampai, setFilterSampai]     = useState('');
  const [filterKategori, setFilterKategori] = useState('semua');
  const [search, setSearch]                 = useState('');
  const [showRingkasan, setShowRingkasan]   = useState(false);
  const [modal, setModal]   = useState(false);
  const [form, setForm]     = useState(empty);
  const [errors, setErrors] = useState({});
  const [modalEdit, setModalEdit]     = useState(false);
  const [editTarget, setEditTarget]   = useState(null);
  const [formEdit, setFormEdit]       = useState(empty);
  const [errorsEdit, setErrorsEdit]   = useState({});
  const [editSaldoAwal, setEditSaldoAwal]   = useState(false);
  const [inputSaldoAwal, setInputSaldoAwal] = useState('');

  const { show: toast } = useToast();
  const { transaksi, semua, totalMasuk, totalKeluar, saldo, saldoSemua, saldoAwal, setSaldoAwal, ringkasanKategori, tambah, hapus, edit } =
    useTransactions({ dari: filterDari || null, sampai: filterSampai || null, kategori: filterKategori, search });

  const adaFilter = filterDari || filterSampai || filterKategori !== 'semua' || search;

  function set(field, val) { setForm(f => ({ ...f, [field]: val })); }
  function setE(field, val) { setFormEdit(f => ({ ...f, [field]: val })); }

  function validate(f, setErr) {
    const e = {};
    if (!f.keterangan.trim()) e.keterangan = 'Nama supplier wajib diisi';
    if (!f.nominal || Number(f.nominal) <= 0) e.nominal = 'Nominal harus lebih dari 0';
    setErr(e);
    return Object.keys(e).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate(form, setErrors)) return;
    tambah({ ...form, nominal: Number(form.nominal), jumlah: form.jumlah ? Number(form.jumlah) : null, namaBarang: form.namaBarang || null });
    toast('Transaksi berhasil ditambahkan');
    setForm(empty); setModal(false);
  }

  function openEdit(t) {
    setEditTarget(t);
    setFormEdit({ tanggal: t.tanggal, jenis: t.jenis, kategori: t.kategori, keterangan: t.keterangan, nominal: t.nominal.toString(), namaBarang: t.namaBarang ?? '', jumlah: t.jumlah?.toString() ?? '', satuan: t.satuan ?? 'kg', notaFile: null });
    setErrorsEdit({});
    setModalEdit(true);
  }

  function submitEdit(e) {
    e.preventDefault();
    if (!validate(formEdit, setErrorsEdit)) return;
    edit(editTarget.id, { ...formEdit, nominal: Number(formEdit.nominal), jumlah: formEdit.jumlah ? Number(formEdit.jumlah) : null, namaBarang: formEdit.namaBarang || null });
    toast('Transaksi berhasil diperbarui');
    setModalEdit(false);
  }

  function resetFilter() { setFilterDari(''); setFilterSampai(''); setFilterKategori('semua'); setSearch(''); }

  const ringkasanList = Object.entries(ringkasanKategori).sort((a, b) => b[1] - a[1]);
  const maxRingkasan = ringkasanList[0]?.[1] ?? 1;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Kas Harian"
        subtitle="Catatan pemasukan & pengeluaran dapur"
        icon={<Wallet size={20} />}
        action={<Button onClick={() => setModal(true)} size="md"><Plus size={16} /> Tambah</Button>}
      />

      {/* Saldo Awal */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Saldo Awal Kas</p>
          {editSaldoAwal ? (
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Rp</span>
              <input
                type="number"
                value={inputSaldoAwal}
                onChange={e => setInputSaldoAwal(e.target.value)}
                className="w-40 rounded-lg border border-teal-300 dark:border-teal-600 bg-white dark:bg-slate-700 px-2.5 py-1 text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
                placeholder="0" autoFocus
              />
              <button
                onClick={() => { setSaldoAwal(Number(inputSaldoAwal) || 0); toast('Saldo awal disimpan'); setEditSaldoAwal(false); }}
                className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition-colors"
              >Simpan</button>
              <button onClick={() => setEditSaldoAwal(false)} className="text-xs text-slate-400 hover:text-slate-600">Batal</button>
            </div>
          ) : (
            <p className={`text-lg font-black mt-0.5 ${saldoAwal > 0 ? 'text-slate-800 dark:text-slate-100' : 'text-slate-300 dark:text-slate-600'}`}>
              {saldoAwal > 0 ? formatRupiah(saldoAwal) : 'Belum diset'}
            </p>
          )}
        </div>
        {!editSaldoAwal && (
          <button
            onClick={() => { setInputSaldoAwal(saldoAwal > 0 ? saldoAwal.toString() : ''); setEditSaldoAwal(true); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:border-teal-400 hover:text-teal-600 transition-colors shrink-0"
          >
            <Edit2 size={12} /> Ubah
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <StatCard icon="↑" label="Total Masuk"  value={formatRupiahCompact(semua.filter(t=>t.jenis==='masuk').reduce((s,t)=>s+t.nominal,0))}  color="emerald" animate className="animate-delay-100" />
        <StatCard icon="↓" label="Total Keluar" value={formatRupiahCompact(semua.filter(t=>t.jenis==='keluar').reduce((s,t)=>s+t.nominal,0))} color="rose"    animate className="animate-delay-150" />
        <StatCard icon="=" label="Saldo Kas"    value={formatRupiahCompact(saldoSemua)} color={saldoSemua >= 0 ? 'teal' : 'rose'}              animate className="animate-delay-200" />
      </div>

      <Card className="animate-fade-in-up animate-delay-200 space-y-3">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Cari supplier atau nama barang..."
            className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white dark:bg-slate-700 transition-colors"
          />
          {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold">✕</button>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Dari Tanggal" type="date" value={filterDari} onChange={e => setFilterDari(e.target.value)} />
          <Input label="Sampai Tanggal" type="date" value={filterSampai} onChange={e => setFilterSampai(e.target.value)} />
        </div>
        <div className="flex gap-2 items-center flex-wrap">
          <Select value={filterKategori} onChange={e => setFilterKategori(e.target.value)}
            options={[{ value: 'semua', label: 'Semua Kategori' }, ...KATEGORI_OPTIONS]} className="flex-1" />
          {adaFilter && <Button variant="ghost" size="md" onClick={resetFilter}>Reset</Button>}
        </div>

        {adaFilter && (
          <div className="border-t border-slate-100 dark:border-slate-700 pt-3 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400">Masuk</p>
                <p className="font-bold text-emerald-600 dark:text-emerald-400 text-sm tabular-nums">{formatRupiahCompact(totalMasuk)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400">Keluar</p>
                <p className="font-bold text-rose-600 dark:text-rose-400 text-sm tabular-nums">{formatRupiahCompact(totalKeluar)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400">Saldo</p>
                <p className={`font-bold text-sm tabular-nums ${saldo >= 0 ? 'text-teal-700 dark:text-teal-400' : 'text-rose-600 dark:text-rose-400'}`}>{formatRupiahCompact(saldo)}</p>
              </div>
            </div>
            {ringkasanList.length > 0 && (
              <div>
                <button onClick={() => setShowRingkasan(v => !v)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors w-full">
                  <BarChart2 size={13} /> Ringkasan per Kategori
                  <span className="ml-auto">{showRingkasan ? '▲' : '▼'}</span>
                </button>
                {showRingkasan && (
                  <div className="mt-2 space-y-2">
                    {ringkasanList.map(([kat, total]) => (
                      <div key={kat}>
                        <div className="flex justify-between items-center mb-1">
                          <span className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${KATEGORI_COLOR[kat]}`}>{KATEGORI_LABEL[kat]}</span>
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tabular-nums">{formatRupiahCompact(total)}</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full bg-rose-400 rounded-full transition-all" style={{ width: `${(total / maxRingkasan) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Card>

      <Card padding={false} className="animate-fade-in-up animate-delay-300">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">{transaksi.length} transaksi</p>
        </div>
        {transaksi.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <p className="text-3xl mb-2">📭</p>
            <p className="text-sm font-medium">{search ? 'Tidak ada hasil pencarian' : 'Belum ada transaksi'}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
            {transaksi.map(t => (
              <div key={t.id} className="flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${t.jenis === 'masuk' ? 'bg-emerald-100 dark:bg-emerald-900/40' : 'bg-rose-100 dark:bg-rose-900/40'}`}>
                  {t.jenis === 'masuk'
                    ? <ArrowUpRight size={16} className="text-emerald-600 dark:text-emerald-400" />
                    : <ArrowDownRight size={16} className="text-rose-600 dark:text-rose-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight">{t.keterangan}</p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${KATEGORI_COLOR[t.kategori]}`}>{KATEGORI_LABEL[t.kategori]}</span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">{formatTanggalPendek(t.tanggal)}</span>
                    {t.namaBarang && <span className="text-xs text-slate-400 dark:text-slate-500">• {t.namaBarang} {t.jumlah} {t.satuan}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <p className={`text-sm font-bold tabular-nums ${t.jenis === 'masuk' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {t.jenis === 'masuk' ? '+' : '-'}{formatRupiahCompact(t.nominal)}
                  </p>
                  <button onClick={() => openEdit(t)} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-500 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/30 transition-colors">
                    <Edit2 size={13} />
                  </button>
                  <button onClick={() => { hapus(t.id); toast('Transaksi dihapus', 'info'); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal open={modal} onClose={() => { setModal(false); setErrors({}); setForm(empty); }} title="Tambah Transaksi Kas">
        <form onSubmit={submit} className="space-y-4">
          <FormBody f={form} setF={set} err={errors} />
          <div className="pt-2"><Button type="submit" fullWidth size="lg">Simpan Transaksi</Button></div>
        </form>
      </Modal>

      <Modal open={modalEdit} onClose={() => { setModalEdit(false); setErrorsEdit({}); }} title="Edit Transaksi">
        <form onSubmit={submitEdit} className="space-y-4">
          <FormBody f={formEdit} setF={setE} err={errorsEdit} />
          <div className="pt-2"><Button type="submit" fullWidth size="lg">Simpan Perubahan</Button></div>
        </form>
      </Modal>
    </div>
  );
}
