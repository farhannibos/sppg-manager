import { useAppData } from '../contexts/AppDataContext';
import { hariIni } from '../utils/formatters';

export function usePengiriman(tanggal = hariIni()) {
  const {
    pengiriman, updatePengiriman, tambahPengiriman,
    sekolah, hapusSekolah, tambahSekolahDanJadwal, editSekolah,
    tambahJadwalSekolah, buatJadwalHarian,
  } = useAppData();

  const dataHariIni        = pengiriman.filter(p => p.tanggal === tanggal);
  const sudahKirim         = dataHariIni.filter(p => p.status === 'terkirim').length;
  const totalPorsiTerkirim = dataHariIni
    .filter(p => p.status === 'terkirim')
    .reduce((s, p) => s + p.porsiDikirim, 0);

  return {
    pengiriman: [...pengiriman].sort((a, b) => b.tanggal.localeCompare(a.tanggal)),
    dataHariIni,
    sekolah,
    sudahKirim,
    totalSekolah: dataHariIni.length,
    totalPorsiTerkirim,
    update: updatePengiriman,
    tambah: tambahPengiriman,
    hapusSekolah,
    tambahSekolahDanJadwal,
    editSekolah,
    tambahJadwalSekolah,
    buatJadwalHarian,
  };
}
