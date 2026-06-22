import { useAppData } from '../contexts/AppDataContext';
import { useTransactions } from './useTransactions';
import { hariIni } from '../utils/formatters';

export function useHPP() {
  const { porsiHarian, simpanPorsiHarian } = useAppData();
  const { totalBiayaTanggal } = useTransactions({});

  function hitungHPP(tanggal, jumlahPorsi, tarifBGN) {
    const totalBiaya = totalBiayaTanggal(tanggal);
    const hpp        = jumlahPorsi > 0 ? totalBiaya / jumlahPorsi : 0;
    const margin     = tarifBGN - hpp;
    const totalUntung = margin * jumlahPorsi;
    return { totalBiaya, hpp, margin, totalUntung, untung: margin >= 0 };
  }

  const dataGrafik = [...porsiHarian]
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .map(p => {
      const { hpp, totalUntung, untung } = hitungHPP(p.tanggal, p.jumlahPorsi, p.tarifBGN);
      return {
        tanggal: p.tanggal,
        hpp: Math.round(hpp),
        tarif: p.tarifBGN,
        margin: Math.round(p.tarifBGN - hpp),
        totalUntung: Math.round(totalUntung),
        untung,
        porsi: p.jumlahPorsi,
      };
    });

  const hppHariIni = (() => {
    const p = porsiHarian.find(p => p.tanggal === hariIni());
    if (!p) return null;
    return { ...p, ...hitungHPP(p.tanggal, p.jumlahPorsi, p.tarifBGN) };
  })();

  return {
    porsiHarian,
    simpanPorsiHarian,
    hitungHPP,
    dataGrafik,
    hppHariIni,
  };
}
