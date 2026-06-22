import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { useAppData } from '../contexts/AppDataContext';
import { formatTanggalPendek, hariIni } from '../utils/formatters';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import { CheckCircle, PenTool, Plus, MessageSquare, ClipboardList } from 'lucide-react';

export default function BuktiPage() {
  const { show: toast } = useToast();
  const { buktiTerima, simpanBukti, sekolah } = useAppData();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ sekolahNama: '', tanggal: hariIni(), catatan: '', sudahTandaTangan: false });

  function submit(e) {
    e.preventDefault();
    simpanBukti({ ...form });
    toast('Bukti terima disimpan');
    setForm({ sekolahNama: '', tanggal: hariIni(), catatan: '', sudahTandaTangan: false });
    setModal(false);
  }

  const sudahLengkap = buktiTerima.filter(b => b.sudahTandaTangan).length;
  const belumLengkap = buktiTerima.filter(b => !b.sudahTandaTangan).length;

  return (
    <div className="space-y-5">

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-800 dark:text-slate-100">Bukti Terima</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Serah terima makanan di sekolah</p>
        </div>
        <button
          onClick={() => setModal(true)}
          className="flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={15} /> Tambah
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-4 flex items-center gap-4">
        <div className="flex-1 text-center">
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{sudahLengkap}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Lengkap + TTD</p>
        </div>
        <div className="w-px h-10 bg-slate-100 dark:bg-slate-700" />
        <div className="flex-1 text-center">
          <p className="text-3xl font-black text-amber-500">{belumLengkap}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Perlu TTD</p>
        </div>
        <div className="w-px h-10 bg-slate-100 dark:bg-slate-700" />
        <div className="flex-1 text-center">
          <p className="text-3xl font-black text-slate-700 dark:text-slate-200">{buktiTerima.length}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Total Bukti</p>
        </div>
      </div>

      {buktiTerima.length === 0 ? (
        <div className="py-16 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center gap-2">
          <ClipboardList size={36} className="text-slate-200 dark:text-slate-600" />
          <p className="font-semibold text-slate-500 dark:text-slate-400">Belum ada bukti terima</p>
          <p className="text-sm">Tambah bukti setelah makanan diterima sekolah</p>
        </div>
      ) : (
        <div className="space-y-2">
          {buktiTerima.map(b => (
            <div key={b.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 px-4 py-3.5 flex items-start gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                b.sudahTandaTangan ? 'bg-emerald-100 dark:bg-emerald-900/40' : 'bg-amber-100 dark:bg-amber-900/40'
              }`}>
                {b.sudahTandaTangan
                  ? <CheckCircle size={18} className="text-emerald-600 dark:text-emerald-400" />
                  : <PenTool size={18} className="text-amber-600 dark:text-amber-400" />
                }
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight">{b.sekolahNama}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    b.sudahTandaTangan
                      ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400'
                      : 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400'
                  }`}>
                    {b.sudahTandaTangan ? 'Lengkap' : 'Perlu TTD'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{formatTanggalPendek(b.tanggal)}</p>
                {b.catatan && (
                  <div className="flex items-center gap-1 mt-1.5">
                    <MessageSquare size={11} className="text-slate-300 dark:text-slate-600 shrink-0" />
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">{b.catatan}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modal} onClose={() => setModal(false)} title="Tambah Bukti Terima">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Nama Sekolah</label>
            <select
              value={form.sekolahNama}
              onChange={e => setForm(f => ({ ...f, sekolahNama: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
              required
            >
              <option value="">-- Pilih Sekolah --</option>
              {sekolah.map(s => <option key={s.id} value={s.nama}>{s.nama}</option>)}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Tanggal</label>
            <input
              type="date"
              value={form.tanggal}
              onChange={e => setForm(f => ({ ...f, tanggal: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
              Catatan <span className="font-normal text-slate-400 dark:text-slate-500">(opsional)</span>
            </label>
            <textarea
              rows={2}
              value={form.catatan}
              onChange={e => setForm(f => ({ ...f, catatan: e.target.value }))}
              placeholder="cth: Makanan diterima dalam kondisi baik"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer bg-slate-50 dark:bg-slate-700/50 rounded-xl px-4 py-3">
            <input
              type="checkbox"
              checked={form.sudahTandaTangan}
              onChange={e => setForm(f => ({ ...f, sudahTandaTangan: e.target.checked }))}
              className="w-5 h-5 rounded accent-teal-600"
            />
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Sudah ada tanda tangan</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Penerima sudah TTD bukti serah terima</p>
            </div>
          </label>

          <Button type="submit" fullWidth size="lg">Simpan Bukti</Button>
        </form>
      </Modal>
    </div>
  );
}
