import { useAppData } from '../contexts/AppDataContext';
import { selisihHari } from '../utils/formatters';

export function usePiutang() {
  const { piutang, tambahPiutang, ubahStatusPiutang } = useAppData();

  const data = [...piutang].sort((a, b) => b.tanggalKirimInvoice.localeCompare(a.tanggalKirimInvoice));

  const totalBelumDibayar = data
    .filter(p => p.status === 'belum')
    .reduce((s, p) => s + p.nilaiTagihan, 0);

  const totalLunas = data
    .filter(p => p.status === 'lunas')
    .reduce((s, p) => s + p.nilaiTagihan, 0);

  const dataEnriched = data.map(p => ({
    ...p,
    telatHari: p.status === 'belum' ? selisihHari(p.tanggalKirimInvoice) : 0,
  }));

  return {
    piutang: dataEnriched,
    totalBelumDibayar,
    totalLunas,
    tambah: tambahPiutang,
    ubahStatus: ubahStatusPiutang,
  };
}
