import { useAppData } from '../contexts/AppDataContext';

export function useMenu() {
  const { menuHarian, simpanMenu, porsiHarian } = useAppData();

  const sorted = [...menuHarian].sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  function menuUntukTanggal(tanggal) {
    return menuHarian.find(m => m.tanggal === tanggal) ?? null;
  }

  function porsiUntukTanggal(tanggal) {
    return porsiHarian.find(p => p.tanggal === tanggal)?.jumlahPorsi ?? 0;
  }

  return {
    menuHarian: sorted,
    menuUntukTanggal,
    porsiUntukTanggal,
    simpan: simpanMenu,
  };
}
