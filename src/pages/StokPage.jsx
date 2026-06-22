import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { useStok } from '../hooks/useStok';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';
import { Plus, AlertTriangle, Edit2, Trash2, MinusCircle, History, Search, TrendingDown, TrendingUp } from 'lucide-react';

const SATUAN_OPTIONS = [
  { value: 'kg', label: 'kg' }, { value: 'liter', label: 'liter' },
  { value: 'pcs', label: 'pcs' }, { value: 'tabung', label: 'tabung' }, { value: 'bungkus', label: 'bungkus' },
];

const KATEGORI_OPTIONS = [
  { value: 'karbohidrat', label: 'Karbohidrat' }, { value: 'protein', label: 'Protein' },
  { value: 'sayuran', label: 'Sayuran' }, { value: 'bumbu', label: 'Bumbu' }, { value: 'energi', label: 'Energi' },
];

const KATEGORI_COLOR = {
  karbohidrat: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400',
  protein:     'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400',
  sayuran:     'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400',
  bumbu:       'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400',
  energi:      'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400',
};

const TIPE_CONFIG = {
  kurangi: { label: 'Kurangi', color: 'text-rose-600 dark:text-rose-400',    bg: 'bg-rose-50 dark:bg-rose-900/30',    icon: <TrendingDown size={12} /> },
  tambah:  { label: 'Tambah',  color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/30', icon: <TrendingUp size={12} /> },
  edit:    { label: 'Edit',    color: 'text-slate-600 dark:text-slate-400',   bg: 'bg-slate-50 dark:bg-slate-700/50',   icon: <Edit2 size={12} /> },
};

export default function StokPage() {
  const { show: toast } = useToast();
  const { stokBahan, riwayatStok, menipis, statusStok, update, kurangi, tambah, hapus } = useStok();

  const [search, setSearch]                 = useState('');
  const [filterStatus, setFilterStatus]     = useState('semua');
  const [filterKategori, setFilterKategori] = useState('semua');
  const [modal, setModal]   = useState(false);
  const [form, setForm]     = useState({ nama: '', satuan: 'kg', stok: '', stokMinimum: '', kategori: 'protein' });
  const [editId, setEditId]     = useState(null);
  const [editStok, setEditStok] = useState('');
  const [modalKurangi, setModalKurangi]   = useState(false);
  const [kurangiTarget, setKurangiTarget] = useState(null);
  const [kurangiJumlah, setKurangiJumlah] = useState('');
  const [kurangiKet, setKurangiKet]       = useState('');
  const [errKurangi, setErrKurangi]       = useState('');
  const [konfirmHapus, setKonfirmHapus] = useState(null);
  const [showRiwayat, setShowRiwayat]     = useState(false);
  const [riwayatFilter, setRiwayatFilter] = useState('semua');

  const filtered = stokBahan.filter(s => {
    if (filterStatus === 'menipis' && statusStok(s) === 'aman') return false;
    if (filterKategori !== 'semua' && s.kategori !== filterKategori) return false;
    if (search && !s.nama.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const riwayatFiltered = riwayatFilter === 'semua' ? riwayatStok : riwayatStok.filter(r => r.tipe === riwayatFilter);

  function set(f, v) { setForm(p => ({ ...p, [f]: v })); }

  function submitBahan(e) {
    e.preventDefault();
    tambah({ ...form, stok: Number(form.stok), stokMinimum: Number(form.stokMinimum) });
    toast('Bahan berhasil ditambahkan');
    setForm({ nama: '', satuan: 'kg', stok: '', stokMinimum: '', kategori: 'protein' });
    setModal(false);
  }

  function simpanEdit(id) { update(id, Number(editStok)); toast('Stok diperbarui'); setEditId(null); setEditStok(''); }

  function openKurangi(s) { setKurangiTarget(s); setKurangiJumlah(''); setKurangiKet(''); setErrKurangi(''); setModalKurangi(true); }

  function submitKurangi(e) {
    e.preventDefault();
    const jml = Number(kurangiJumlah);
    if (!jml || jml <= 0) { setErrKurangi('Jumlah harus lebih dari 0'); return; }
    if (jml > kurangiTarget.stok) { setErrKurangi(`Stok hanya tersisa ${kurangiTarget.stok} ${kurangiTarget.satuan}`); return; }
    kurangi(kurangiTarget.id, jml, kurangiKet || 'Pemakaian');
    toast(`Stok ${kurangiTarget.nama} dikurangi ${jml} ${kurangiTarget.satuan}`);
    setModalKurangi(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-800 dark:text-slate-100">Stok Bahan</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Ketersediaan bahan baku dapur</p>
        </div>
        <button onClick={() => setModal(true)} className="flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
          <Plus size={15} /> Tambah
        </button>
      </div>

      {/* Stats bar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-4 flex items-center">
        <div className="flex-1 text-center">
          <p className="text-3xl font-black text-slate-800 dark:text-slate-100">{stokBahan.length}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Jenis Bahan</p>
        </div>
        <div className="w-px h-10 bg-slate-100 dark:bg-slate-700" />
        <div className="flex-1 text-center">
          <p className={`text-3xl font-black ${menipis.length > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>{menipis.length}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Stok Menipis</p>
        </div>
        <div className="w-px h-10 bg-slate-100 dark:bg-slate-700" />
        <div className="flex-1 text-center">
          <p className="text-3xl font-black text-emerald-500">{stokBahan.length - menipis.length}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Stok Aman</p>
        </div>
      </div>

      {menipis.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-2xl px-4 py-3 flex items-start gap-3">
          <AlertTriangle size={15} className="text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-1.5">Perlu segera dibeli</p>
            <div className="flex flex-wrap gap-1.5">
              {menipis.map(s => (
                <span key={s.id} className="text-xs bg-amber-100 dark:bg-amber-800/50 text-amber-700 dark:text-amber-300 font-semibold px-2.5 py-1 rounded-full">
                  {s.nama} — sisa {s.stok} {s.satuan}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search + filter */}
      <div className="space-y-2">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari bahan..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white dark:bg-slate-700 transition-colors"
          />
          {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold">✕</button>}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {['semua', 'menipis'].map(f => (
            <button key={f} onClick={() => setFilterStatus(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${filterStatus === f ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400' : 'border-slate-200 dark:border-slate-600 text-slate-400 dark:text-slate-500 hover:border-slate-300'}`}>
              {f === 'semua' ? 'Semua' : 'Menipis'}
            </button>
          ))}
          <span className="text-slate-200 dark:text-slate-700 self-center">│</span>
          {['semua', ...KATEGORI_OPTIONS.map(k => k.value)].map(k => (
            <button key={k} onClick={() => setFilterKategori(k)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${filterKategori === k ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400' : 'border-slate-200 dark:border-slate-600 text-slate-400 dark:text-slate-500 hover:border-slate-300'}`}>
              {k === 'semua' ? 'Semua' : KATEGORI_OPTIONS.find(o => o.value === k)?.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center gap-2">
          <Search size={32} className="text-slate-200 dark:text-slate-600" />
          <p className="text-sm">Tidak ada bahan yang cocok</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(s => {
            const status    = statusStok(s);
            const isEditing = editId === s.id;
            const maxBar    = Math.max(s.stokMinimum * 2.5, s.stok, 1);
            const pct       = Math.min(100, (s.stok / maxBar) * 100);
            const barColor  = s.stok === 0 ? 'bg-rose-500' : s.stok < s.stokMinimum ? 'bg-amber-400' : 'bg-emerald-400';

            return (
              <div key={s.id} className={`bg-white dark:bg-slate-800 rounded-2xl border px-4 py-3 ${status !== 'aman' ? 'border-amber-200 dark:border-amber-700' : 'border-slate-100 dark:border-slate-700'}`}>
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{s.nama}</p>
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${KATEGORI_COLOR[s.kategori] ?? 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                        {s.kategori}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${pct}%` }} />
                      </div>
                      <span className={`text-xs font-bold tabular-nums shrink-0 ${s.stok === 0 ? 'text-rose-600 dark:text-rose-400' : s.stok < s.stokMinimum ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                        {s.stok} {s.satuan}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Min. {s.stokMinimum} {s.satuan}</p>
                  </div>

                  {isEditing ? (
                    <div className="flex items-center gap-2 shrink-0 mt-1">
                      <input
                        type="number" value={editStok} onChange={e => setEditStok(e.target.value)}
                        className="w-20 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-2 py-1 text-sm text-center text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
                        autoFocus
                      />
                      <button onClick={() => simpanEdit(s.id)} className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700">OK</button>
                      <button onClick={() => setEditId(null)} className="text-xs text-slate-400">Batal</button>
                    </div>
                  ) : konfirmHapus === s.id ? (
                    <div className="flex items-center gap-1.5 shrink-0 mt-1">
                      <span className="text-xs text-rose-500 dark:text-rose-400 font-medium">Hapus?</span>
                      <button onClick={() => { hapus(s.id); toast('Bahan dihapus', 'info'); setKonfirmHapus(null); }}
                        className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-semibold hover:bg-rose-600">Ya</button>
                      <button onClick={() => setKonfirmHapus(null)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-600">Tidak</button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-0.5 shrink-0 mt-1">
                      <button onClick={() => openKurangi(s)} title="Kurangi stok"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors">
                        <MinusCircle size={15} />
                      </button>
                      <button onClick={() => { setEditId(s.id); setEditStok(s.stok.toString()); }} title="Edit stok"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-500 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/30 transition-colors">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => setKonfirmHapus(s.id)} title="Hapus"
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Riwayat collapsible */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
        <button
          onClick={() => setShowRiwayat(v => !v)}
          className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <History size={15} className="text-slate-400 dark:text-slate-500" />
            <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Riwayat Perubahan</p>
            <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 font-semibold px-2 py-0.5 rounded-full">{riwayatStok.length}</span>
          </div>
          <span className="text-slate-400 dark:text-slate-500 text-xs">{showRiwayat ? '▲ Tutup' : '▼ Lihat'}</span>
        </button>

        {showRiwayat && (
          <>
            <div className="px-4 py-2 flex gap-2 border-b border-slate-100 dark:border-slate-700">
              {['semua', 'kurangi', 'tambah', 'edit'].map(t => (
                <button key={t} onClick={() => setRiwayatFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${riwayatFilter === t ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400' : 'border-slate-200 dark:border-slate-600 text-slate-400 dark:text-slate-500'}`}>
                  {t === 'semua' ? 'Semua' : t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            {riwayatFiltered.length === 0 ? (
              <div className="py-8 text-center text-slate-400 dark:text-slate-500 text-sm">Belum ada riwayat</div>
            ) : (
              <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
                {riwayatFiltered.map(r => {
                  const cfg = TIPE_CONFIG[r.tipe] ?? TIPE_CONFIG.edit;
                  return (
                    <div key={r.id} className="flex items-start gap-3 px-4 py-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${cfg.bg}`}>
                        <span className={cfg.color}>{cfg.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{r.namaBahan}</p>
                          <span className={`text-xs font-semibold ${cfg.color}`}>{cfg.label}</span>
                          <span className="text-xs text-slate-400 dark:text-slate-500">{r.jumlah} {stokBahan.find(s => s.id === r.stokId)?.satuan ?? ''}</span>
                        </div>
                        {r.keterangan && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{r.keterangan}</p>}
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{r.stokSebelum} → {r.stokSesudah} • {r.waktu}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Tambah Bahan Baku">
        <form onSubmit={submitBahan} className="space-y-4">
          <Input label="Nama Bahan" value={form.nama} onChange={e => set('nama', e.target.value)} placeholder="cth: Beras" required />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Satuan" value={form.satuan} onChange={e => set('satuan', e.target.value)} options={SATUAN_OPTIONS} />
            <Select label="Kategori" value={form.kategori} onChange={e => set('kategori', e.target.value)} options={KATEGORI_OPTIONS} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Stok Awal" type="number" value={form.stok} onChange={e => set('stok', e.target.value)} placeholder="0" required />
            <Input label="Stok Minimum" type="number" value={form.stokMinimum} onChange={e => set('stokMinimum', e.target.value)} placeholder="10" required />
          </div>
          <Button type="submit" fullWidth size="lg">Tambah Bahan</Button>
        </form>
      </Modal>

      <Modal open={modalKurangi} onClose={() => setModalKurangi(false)} title="Kurangi Stok">
        {kurangiTarget && (
          <form onSubmit={submitKurangi} className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100">{kurangiTarget.nama}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Stok saat ini</p>
              </div>
              <p className="text-2xl font-black text-slate-700 dark:text-slate-200">
                {kurangiTarget.stok} <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">{kurangiTarget.satuan}</span>
              </p>
            </div>
            <Input
              label={`Jumlah yang Dipakai (${kurangiTarget.satuan})`} type="number"
              value={kurangiJumlah} onChange={e => { setKurangiJumlah(e.target.value); setErrKurangi(''); }}
              placeholder="0" error={errKurangi} autoFocus
            />
            <Input label="Keterangan (opsional)" value={kurangiKet} onChange={e => setKurangiKet(e.target.value)} placeholder="cth: Pemakaian masak hari ini" />
            {kurangiJumlah && Number(kurangiJumlah) > 0 && (
              <div className="bg-rose-50 dark:bg-rose-900/30 rounded-xl px-4 py-2.5 flex justify-between items-center">
                <p className="text-xs text-rose-600 dark:text-rose-400">Sisa setelah dikurangi</p>
                <p className="font-bold text-rose-700 dark:text-rose-400">{Math.max(0, kurangiTarget.stok - Number(kurangiJumlah))} {kurangiTarget.satuan}</p>
              </div>
            )}
            <Button type="submit" fullWidth size="lg">Kurangi Stok</Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
