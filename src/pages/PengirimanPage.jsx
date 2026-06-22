import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { usePengiriman } from '../hooks/usePengiriman';
import { formatTanggalPendek, hariIni } from '../utils/formatters';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import { Truck, CheckCircle, Clock, AlertCircle, Trash2, Plus, Edit2, MessageSquare, ChevronLeft, ChevronRight, CalendarPlus, Building2, Inbox } from 'lucide-react';

const emptySekolah = { nama: '', alamat: '', jumlahSiswa: '', kelas: 'I–VI' };

const STATUS_CONFIG = {
  terkirim: {
    label: 'Terkirim',
    dot:  'bg-emerald-400',
    text: 'text-emerald-700 dark:text-emerald-400',
    pill: 'bg-emerald-100 dark:bg-emerald-900/40',
    icon: <CheckCircle size={12} />,
  },
  proses: {
    label: 'Dalam Proses',
    dot:  'bg-amber-400',
    text: 'text-amber-700 dark:text-amber-400',
    pill: 'bg-amber-100 dark:bg-amber-900/40',
    icon: <Clock size={12} />,
  },
  belum: {
    label: 'Belum Kirim',
    dot:  'bg-slate-300 dark:bg-slate-600',
    text: 'text-slate-500 dark:text-slate-400',
    pill: 'bg-slate-100 dark:bg-slate-700',
    icon: <AlertCircle size={12} />,
  },
};

function geserTanggal(dateStr, delta) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + delta);
  return d.toISOString().slice(0, 10);
}

export default function PengirimanPage() {
  const { show: toast } = useToast();
  const [filterTanggal, setFilterTanggal] = useState(hariIni());
  const {
    dataHariIni, sekolah, sudahKirim, totalSekolah, totalPorsiTerkirim,
    update, hapusSekolah, tambahSekolahDanJadwal, editSekolah,
    tambahJadwalSekolah, buatJadwalHarian,
  } = usePengiriman(filterTanggal);

  const [updating, setUpdating]               = useState(null);
  const [modalTambah, setModalTambah]         = useState(false);
  const [formSekolah, setFormSekolah]         = useState(emptySekolah);
  const [errSekolah, setErrSekolah]           = useState({});
  const [modalEdit, setModalEdit]             = useState(false);
  const [editTarget, setEditTarget]           = useState(null);
  const [formEdit, setFormEdit]               = useState(emptySekolah);
  const [errEdit, setErrEdit]                 = useState({});
  const [konfirmHapus, setKonfirmHapus]       = useState(null);
  const [editPorsiId, setEditPorsiId]         = useState(null);
  const [editPorsiVal, setEditPorsiVal]       = useState('');
  const [editCatatanId, setEditCatatanId]     = useState(null);
  const [editCatatanVal, setEditCatatanVal]   = useState('');
  const [modalJadwal, setModalJadwal]         = useState(false);
  const [jadwalSekolahId, setJadwalSekolahId] = useState('');
  const [jadwalPorsi, setJadwalPorsi]         = useState('');
  const [errJadwal, setErrJadwal]             = useState({});

  function ubahStatus(id, status) {
    setUpdating(id);
    const jam = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    update(id, { status, jamKirim: status === 'terkirim' ? jam : undefined });
    if (status === 'terkirim') toast('Pengiriman ditandai terkirim');
    setTimeout(() => setUpdating(null), 500);
  }

  function validateSekolah(f) {
    const e = {};
    if (!f.nama.trim())   e.nama   = 'Nama sekolah wajib diisi';
    if (!f.alamat.trim()) e.alamat = 'Alamat wajib diisi';
    if (!f.jumlahSiswa || Number(f.jumlahSiswa) <= 0) e.jumlahSiswa = 'Jumlah siswa harus lebih dari 0';
    return e;
  }

  function submitTambah(e) {
    e.preventDefault();
    const err = validateSekolah(formSekolah);
    if (Object.keys(err).length) { setErrSekolah(err); return; }
    tambahSekolahDanJadwal({ ...formSekolah, jumlahSiswa: Number(formSekolah.jumlahSiswa) }, filterTanggal);
    toast('Sekolah berhasil ditambahkan');
    setFormSekolah(emptySekolah); setErrSekolah({});
    setModalTambah(false);
  }

  function openEditSekolah(s) {
    setEditTarget(s);
    setFormEdit({ nama: s.nama, alamat: s.alamat, jumlahSiswa: s.jumlahSiswa, kelas: s.kelas });
    setErrEdit({});
    setModalEdit(true);
  }

  function submitEdit(e) {
    e.preventDefault();
    const err = validateSekolah(formEdit);
    if (Object.keys(err).length) { setErrEdit(err); return; }
    editSekolah(editTarget.id, { ...formEdit, jumlahSiswa: Number(formEdit.jumlahSiswa) });
    toast('Data sekolah diperbarui');
    setModalEdit(false);
  }

  function simpanPorsi(id) {
    if (editPorsiVal && Number(editPorsiVal) > 0) update(id, { porsiDikirim: Number(editPorsiVal) });
    setEditPorsiId(null);
  }

  function simpanCatatan(id) {
    update(id, { catatan: editCatatanVal });
    setEditCatatanId(null);
  }

  const sekolahSudahJadwal = new Set(dataHariIni.map(p => p.sekolahId));
  const sekolahBelumJadwal = sekolah.filter(s => !sekolahSudahJadwal.has(s.id));
  const totalSiswa         = sekolah.reduce((s, sk) => s + sk.jumlahSiswa, 0);
  const progPct            = totalSekolah > 0 ? Math.round((sudahKirim / totalSekolah) * 100) : 0;
  const selesai            = totalSekolah > 0 && sudahKirim === totalSekolah;

  function submitJadwal(e) {
    e.preventDefault();
    const err = {};
    if (!jadwalSekolahId) err.sekolah = 'Pilih sekolah';
    if (!jadwalPorsi || Number(jadwalPorsi) <= 0) err.porsi = 'Porsi harus lebih dari 0';
    if (Object.keys(err).length) { setErrJadwal(err); return; }
    const s = sekolah.find(x => x.id === jadwalSekolahId);
    tambahJadwalSekolah(s.id, s.nama, Number(jadwalPorsi), filterTanggal);
    toast('Jadwal pengiriman ditambahkan');
    setJadwalSekolahId(''); setJadwalPorsi(''); setErrJadwal({});
    setModalJadwal(false);
  }

  return (
    <div className="space-y-4">

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-800 dark:text-slate-100">Pengiriman</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Status kirim makanan ke sekolah</p>
        </div>
        <button
          onClick={() => setModalTambah(true)}
          className="flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Sekolah
        </button>
      </div>

      {/* Date nav + progress */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterTanggal(geserTanggal(filterTanggal, -1))}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <input
            type="date"
            value={filterTanggal}
            onChange={e => setFilterTanggal(e.target.value)}
            className="flex-1 text-sm font-bold text-slate-700 dark:text-slate-200 bg-transparent border-0 focus:outline-none text-center cursor-pointer"
          />
          <button
            onClick={() => setFilterTanggal(geserTanggal(filterTanggal, 1))}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {totalSekolah > 0 ? (
          <>
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-bold text-slate-800 dark:text-slate-100">{sudahKirim}</span> dari {totalSekolah} sekolah terkirim
              </p>
              <p className={`text-xs font-bold ${selesai ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>{progPct}%</p>
            </div>
            <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${selesai ? 'bg-emerald-400' : 'bg-amber-400'}`}
                style={{ width: `${progPct}%` }}
              />
            </div>
            {totalPorsiTerkirim > 0 && (
              <p className="text-xs text-slate-400 dark:text-slate-500 text-right">{totalPorsiTerkirim.toLocaleString('id-ID')} porsi terkirim</p>
            )}
          </>
        ) : (
          <p className="text-xs text-slate-400 dark:text-slate-500 text-center">Belum ada jadwal untuk tanggal ini</p>
        )}
      </div>

      {/* Status banner */}
      {totalSekolah === 0 ? (
        <div className="bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-400 dark:text-slate-500">
              <Inbox size={18} />
            </div>
            <div>
              <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Belum ada jadwal pengiriman</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">untuk {formatTanggalPendek(filterTanggal)}</p>
            </div>
          </div>
          {sekolah.length > 0 && (
            <button
              onClick={() => { buatJadwalHarian(sekolah, filterTanggal); toast('Jadwal otomatis berhasil dibuat'); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
            >
              <CalendarPlus size={15} /> Buat Jadwal untuk Semua Sekolah ({sekolah.length})
            </button>
          )}
        </div>
      ) : selesai ? (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-2xl px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle size={18} className="text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="font-bold text-emerald-700 dark:text-emerald-400 text-sm">Semua pengiriman selesai!</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">Makanan sudah terkirim ke semua {totalSekolah} sekolah.</p>
          </div>
        </div>
      ) : null}

      {/* Daftar pengiriman */}
      {totalSekolah > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Status Pengiriman</p>
            {sekolahBelumJadwal.length > 0 && (
              <button
                onClick={() => { setJadwalSekolahId(''); setJadwalPorsi(''); setErrJadwal({}); setModalJadwal(true); }}
                className="flex items-center gap-1 text-xs font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700"
              >
                <Plus size={13} /> Tambah
              </button>
            )}
          </div>
          <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
            {dataHariIni.map((p, i) => {
              const cfg     = STATUS_CONFIG[p.status];
              const isPorsi = editPorsiId === p.id;
              const isCatat = editCatatanId === p.id;
              return (
                <div key={p.id} className="px-4 py-3.5">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 ${cfg.pill} ${cfg.text}`}>
                      {i + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{p.sekolahNama}</p>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.pill} ${cfg.text}`}>
                          {cfg.icon} {cfg.label}
                        </span>
                      </div>

                      {isPorsi ? (
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <input
                            type="number"
                            value={editPorsiVal}
                            onChange={e => setEditPorsiVal(e.target.value)}
                            className="w-16 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 px-2 py-0.5 text-xs text-center focus:outline-none focus:ring-2 focus:ring-teal-400"
                            autoFocus
                          />
                          <span className="text-xs text-slate-400 dark:text-slate-500">porsi</span>
                          <button onClick={() => simpanPorsi(p.id)} className="text-xs font-semibold text-teal-600 dark:text-teal-400">Simpan</button>
                          <button onClick={() => setEditPorsiId(null)} className="text-xs text-slate-400 dark:text-slate-500">Batal</button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 mt-0.5">
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {p.porsiDikirim} porsi
                            {p.jamKirim && p.status === 'terkirim' && ` • pukul ${p.jamKirim}`}
                          </p>
                          <button
                            onClick={() => { setEditPorsiId(p.id); setEditPorsiVal(p.porsiDikirim.toString()); }}
                            className="text-slate-300 dark:text-slate-600 hover:text-teal-500 transition-colors"
                          >
                            <Edit2 size={10} />
                          </button>
                        </div>
                      )}

                      <div className="mt-1.5">
                        {isCatat ? (
                          <div className="space-y-1.5">
                            <textarea
                              value={editCatatanVal}
                              onChange={e => setEditCatatanVal(e.target.value)}
                              rows={2}
                              placeholder="Tulis catatan..."
                              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
                              autoFocus
                            />
                            <div className="flex gap-2">
                              <button onClick={() => simpanCatatan(p.id)} className="text-xs font-semibold text-teal-600 dark:text-teal-400">Simpan</button>
                              <button onClick={() => setEditCatatanId(null)} className="text-xs text-slate-400 dark:text-slate-500">Batal</button>
                            </div>
                          </div>
                        ) : p.catatan ? (
                          <div
                            className="flex items-start gap-1.5 cursor-pointer group"
                            onClick={() => { setEditCatatanId(p.id); setEditCatatanVal(p.catatan); }}
                          >
                            <MessageSquare size={11} className="text-slate-300 dark:text-slate-600 mt-0.5 shrink-0" />
                            <p className="text-xs text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">{p.catatan}</p>
                          </div>
                        ) : (
                          <button
                            onClick={() => { setEditCatatanId(p.id); setEditCatatanVal(''); }}
                            className="flex items-center gap-1 text-xs text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400 transition-colors"
                          >
                            <MessageSquare size={11} /> Tambah catatan
                          </button>
                        )}
                      </div>

                      {p.status !== 'terkirim' && (
                        <div className="flex gap-2 mt-2">
                          {p.status === 'belum' && (
                            <button
                              onClick={() => ubahStatus(p.id, 'proses')}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold border border-amber-200 dark:border-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors"
                            >
                              <Truck size={12} /> Mulai Kirim
                            </button>
                          )}
                          {p.status === 'proses' && (
                            <button
                              onClick={() => ubahStatus(p.id, 'terkirim')}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold border border-emerald-200 dark:border-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                            >
                              <CheckCircle size={12} /> Konfirmasi Terkirim
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Daftar sekolah */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
          <p className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Daftar Sekolah Penerima</p>
        </div>
        {sekolah.length === 0 ? (
          <div className="py-10 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center gap-2">
            <Building2 size={32} className="text-slate-200 dark:text-slate-600" />
            <p className="text-sm">Belum ada sekolah terdaftar</p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
              {sekolah.map(s => (
                <div key={s.id} className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900/40 rounded-xl flex items-center justify-center text-teal-700 dark:text-teal-400 font-black text-xs shrink-0">
                      {s.nama.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{s.nama}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{s.alamat}</p>
                    </div>
                    <div className="text-right shrink-0 mr-1">
                      <p className="font-black text-sm text-slate-700 dark:text-slate-200">{s.jumlahSiswa}</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">siswa</p>
                    </div>
                    {konfirmHapus === s.id ? (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => { hapusSekolah(s.id); toast('Sekolah dihapus', 'info'); setKonfirmHapus(null); }}
                          className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-semibold hover:bg-rose-600"
                        >Hapus</button>
                        <button
                          onClick={() => setKonfirmHapus(null)}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-600"
                        >Batal</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-0.5 shrink-0">
                        <button onClick={() => openEditSekolah(s)} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-600 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/30 transition-colors">
                          <Edit2 size={13} />
                        </button>
                        <button onClick={() => setKonfirmHapus(s.id)} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 dark:text-slate-600 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">Total siswa</p>
              <p className="font-black text-teal-700 dark:text-teal-400">{totalSiswa.toLocaleString('id-ID')} siswa</p>
            </div>
          </>
        )}
      </div>

      <Modal open={modalTambah} onClose={() => { setModalTambah(false); setErrSekolah({}); setFormSekolah(emptySekolah); }} title="Tambah Sekolah">
        <form onSubmit={submitTambah} className="space-y-4">
          <Input label="Nama Sekolah" value={formSekolah.nama}        onChange={e => setFormSekolah(f => ({ ...f, nama: e.target.value }))}        placeholder="cth: SDN Sukamaju 3"     error={errSekolah.nama} />
          <Input label="Alamat"       value={formSekolah.alamat}      onChange={e => setFormSekolah(f => ({ ...f, alamat: e.target.value }))}      placeholder="cth: Jl. Merdeka No. 10"  error={errSekolah.alamat} />
          <Input label="Jumlah Siswa" type="number" value={formSekolah.jumlahSiswa} onChange={e => setFormSekolah(f => ({ ...f, jumlahSiswa: e.target.value }))} placeholder="0" error={errSekolah.jumlahSiswa} />
          <Input label="Kelas"        value={formSekolah.kelas}       onChange={e => setFormSekolah(f => ({ ...f, kelas: e.target.value }))}       placeholder="cth: I–VI" />
          <Button type="submit" fullWidth size="lg">Simpan Sekolah</Button>
        </form>
      </Modal>

      <Modal open={modalJadwal} onClose={() => setModalJadwal(false)} title="Tambah ke Jadwal">
        <form onSubmit={submitJadwal} className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Pilih Sekolah</p>
            <select
              value={jadwalSekolahId}
              onChange={e => {
                const s = sekolah.find(x => x.id === e.target.value);
                setJadwalSekolahId(e.target.value);
                if (s) setJadwalPorsi(s.jumlahSiswa.toString());
              }}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
            >
              <option value="">-- Pilih sekolah --</option>
              {sekolahBelumJadwal.map(s => (
                <option key={s.id} value={s.id}>{s.nama} ({s.jumlahSiswa} siswa)</option>
              ))}
            </select>
            {errJadwal.sekolah && <p className="text-xs text-rose-500 mt-1">{errJadwal.sekolah}</p>}
          </div>
          <Input label="Jumlah Porsi" type="number" value={jadwalPorsi} onChange={e => setJadwalPorsi(e.target.value)} placeholder="0" error={errJadwal.porsi} />
          <p className="text-xs text-slate-400 dark:text-slate-500">Tanggal: {formatTanggalPendek(filterTanggal)}</p>
          <Button type="submit" fullWidth size="lg">Tambahkan ke Jadwal</Button>
        </form>
      </Modal>

      <Modal open={modalEdit} onClose={() => setModalEdit(false)} title="Edit Sekolah">
        <form onSubmit={submitEdit} className="space-y-4">
          <Input label="Nama Sekolah" value={formEdit.nama}        onChange={e => setFormEdit(f => ({ ...f, nama: e.target.value }))}        placeholder="cth: SDN Sukamaju 3"     error={errEdit.nama} />
          <Input label="Alamat"       value={formEdit.alamat}      onChange={e => setFormEdit(f => ({ ...f, alamat: e.target.value }))}      placeholder="cth: Jl. Merdeka No. 10"  error={errEdit.alamat} />
          <Input label="Jumlah Siswa" type="number" value={formEdit.jumlahSiswa} onChange={e => setFormEdit(f => ({ ...f, jumlahSiswa: e.target.value }))} placeholder="0" error={errEdit.jumlahSiswa} />
          <Input label="Kelas"        value={formEdit.kelas}       onChange={e => setFormEdit(f => ({ ...f, kelas: e.target.value }))}       placeholder="cth: I–VI" />
          <Button type="submit" fullWidth size="lg">Simpan Perubahan</Button>
        </form>
      </Modal>
    </div>
  );
}
