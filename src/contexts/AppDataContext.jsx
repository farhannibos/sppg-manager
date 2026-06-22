import { createContext, useContext, useState, useEffect } from 'react';
import {
  kasTransaksiAwal,
  porsiHarianAwal,
  piutangAwal,
  partnerAwal,
  periodeLabaAwal,
  stokBahanAwal,
  riwayatStokAwal,
  menuHarianAwal,
  daftarSekolah,
  pengirimanAwal,
  buktiTerimaAwal,
} from '../data/mockData';

const AppDataContext = createContext(null);

// ID counter persisted to localStorage so IDs don't reset on refresh
let idCounter = (() => {
  try { return Number(localStorage.getItem('sppg_id')) || 1000; } catch { return 1000; }
})();
function nextId(prefix) {
  idCounter++;
  try { localStorage.setItem('sppg_id', String(idCounter)); } catch {}
  return prefix + idCounter;
}

// useState wrapper that syncs with localStorage
function useLS(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return [value, setValue];
}

export function AppDataProvider({ children }) {
  const [kasTransaksi,  setKasTransaksi]  = useLS('sppg_kas',        kasTransaksiAwal);
  const [porsiHarian,   setPorsiHarian]   = useLS('sppg_porsi',      porsiHarianAwal);
  const [piutang,       setPiutang]       = useLS('sppg_piutang',    piutangAwal);
  const [partner,       setPartner]       = useLS('sppg_partner',    partnerAwal);
  const [periodeLaba,   setPeriodeLaba]   = useLS('sppg_periode',    periodeLabaAwal);
  const [stokBahan,     setStokBahan]     = useLS('sppg_stok',       stokBahanAwal);
  const [riwayatStok,   setRiwayatStok]   = useLS('sppg_riwayat',   riwayatStokAwal);
  const [menuHarian,    setMenuHarian]    = useLS('sppg_menu',       menuHarianAwal);
  const [sekolah,       setSekolah]       = useLS('sppg_sekolah',    daftarSekolah);
  const [pengiriman,    setPengiriman]    = useLS('sppg_pengiriman', pengirimanAwal);
  const [buktiTerima,   setBuktiTerima]   = useLS('sppg_bukti',     buktiTerimaAwal);
  const [saldoAwal,     setSaldoAwal]     = useLS('sppg_saldo_awal', 0);

  // ── KAS ──
  const tambahKasTransaksi = (data) =>
    setKasTransaksi(prev => [{ ...data, id: nextId('k') }, ...prev]);
  const hapusKasTransaksi = (id) =>
    setKasTransaksi(prev => prev.filter(t => t.id !== id));
  const editKasTransaksi = (id, data) =>
    setKasTransaksi(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));

  // ── PORSI ──
  const simpanPorsiHarian = (data) => {
    setPorsiHarian(prev => {
      const idx = prev.findIndex(p => p.tanggal === data.tanggal);
      if (idx >= 0) { const arr = [...prev]; arr[idx] = { ...arr[idx], ...data }; return arr; }
      return [{ ...data, id: nextId('p') }, ...prev];
    });
  };

  // ── PIUTANG ──
  const tambahPiutang = (data) =>
    setPiutang(prev => [{ ...data, id: nextId('pi') }, ...prev]);
  const ubahStatusPiutang = (id, status) =>
    setPiutang(prev => prev.map(p => p.id === id ? { ...p, status } : p));

  // ── PARTNER ──
  const tambahPartner = (data) =>
    setPartner(prev => [...prev, { ...data, id: nextId('bh') }]);
  const hapusPartner = (id) =>
    setPartner(prev => prev.filter(p => p.id !== id));
  const tambahPeriodeLaba = (data) =>
    setPeriodeLaba(prev => [{ ...data, id: nextId('pl') }, ...prev]);

  // ── SEKOLAH ──
  const hapusSekolah  = (id)        => setSekolah(prev => prev.filter(s => s.id !== id));
  const tambahSekolah = (data)      => setSekolah(prev => [...prev, { ...data, id: nextId('sk') }]);
  const editSekolah   = (id, data)  => setSekolah(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  const tambahSekolahDanJadwal = (sekolahData, tanggal) => {
    const skId = nextId('sk');
    setSekolah(prev => [...prev, { ...sekolahData, id: skId }]);
    setPengiriman(prev => [...prev, {
      id: nextId('pg'), tanggal, sekolahId: skId,
      sekolahNama: sekolahData.nama, porsiDikirim: sekolahData.jumlahSiswa,
      jamKirim: '', status: 'belum', catatan: '',
    }]);
  };
  const tambahJadwalSekolah = (sekolahId, sekolahNama, porsi, tanggal) =>
    setPengiriman(prev => [...prev, {
      id: nextId('pg'), tanggal, sekolahId,
      sekolahNama, porsiDikirim: porsi,
      jamKirim: '', status: 'belum', catatan: '',
    }]);
  const buatJadwalHarian = (daftarSekolahList, tanggal) =>
    setPengiriman(prev => [
      ...prev,
      ...daftarSekolahList.map(s => ({
        id: nextId('pg'), tanggal, sekolahId: s.id,
        sekolahNama: s.nama, porsiDikirim: s.jumlahSiswa,
        jamKirim: '', status: 'belum', catatan: '',
      })),
    ]);

  // ── STOK ──
  function logStok(id, tipe, jumlah, stokSebelum, stokSesudah, keterangan) {
    const item = stokBahan.find(s => s.id === id);
    if (!item) return;
    setRiwayatStok(prev => [{
      id: nextId('rs'), stokId: id, namaBahan: item.nama,
      tipe, jumlah, stokSebelum, stokSesudah, keterangan,
      waktu: new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }),
    }, ...prev]);
  }
  const updateStok = (id, stokBaru) => {
    const item = stokBahan.find(s => s.id === id);
    if (item) logStok(id, 'edit', Math.abs(stokBaru - item.stok), item.stok, stokBaru, 'Edit manual');
    setStokBahan(prev => prev.map(s => s.id === id ? { ...s, stok: stokBaru } : s));
  };
  const kurangiStok = (id, jumlah, keterangan = '') => {
    const item = stokBahan.find(s => s.id === id);
    if (!item) return;
    const stokBaru = Math.max(0, item.stok - jumlah);
    logStok(id, 'kurangi', jumlah, item.stok, stokBaru, keterangan);
    setStokBahan(prev => prev.map(s => s.id === id ? { ...s, stok: stokBaru } : s));
  };
  const tambahStok = (data) =>
    setStokBahan(prev => [...prev, { ...data, id: nextId('s') }]);
  const hapusStok  = (id) =>
    setStokBahan(prev => prev.filter(s => s.id !== id));

  // ── MENU ──
  const simpanMenu = (data) => {
    setMenuHarian(prev => {
      const idx = prev.findIndex(m => m.tanggal === data.tanggal);
      if (idx >= 0) { const arr = [...prev]; arr[idx] = { ...arr[idx], ...data }; return arr; }
      return [{ ...data, id: nextId('m') }, ...prev];
    });
  };

  // ── PENGIRIMAN ──
  const updatePengiriman = (id, data) =>
    setPengiriman(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  const tambahPengiriman = (data) =>
    setPengiriman(prev => [...prev, { ...data, id: nextId('pg') }]);

  // ── BUKTI ──
  const simpanBukti = (data) =>
    setBuktiTerima(prev => {
      const idx = prev.findIndex(b => b.id === data.id);
      if (idx >= 0) { const arr = [...prev]; arr[idx] = { ...arr[idx], ...data }; return arr; }
      return [...prev, { ...data, id: nextId('bt') }];
    });

  return (
    <AppDataContext.Provider value={{
      kasTransaksi, tambahKasTransaksi, hapusKasTransaksi, editKasTransaksi,
      porsiHarian, simpanPorsiHarian,
      piutang, tambahPiutang, ubahStatusPiutang,
      partner, tambahPartner, hapusPartner,
      periodeLaba, tambahPeriodeLaba,
      stokBahan, riwayatStok, updateStok, kurangiStok, tambahStok, hapusStok,
      menuHarian, simpanMenu,
      sekolah, hapusSekolah, tambahSekolah, editSekolah, tambahSekolahDanJadwal, tambahJadwalSekolah, buatJadwalHarian,
      pengiriman, updatePengiriman, tambahPengiriman,
      buktiTerima, simpanBukti,
      saldoAwal, setSaldoAwal,
    }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  return useContext(AppDataContext);
}
