import { useAppData } from '../contexts/AppDataContext';

export function useStok() {
  const { stokBahan, riwayatStok, updateStok, kurangiStok, tambahStok, hapusStok } = useAppData();

  const menipis = stokBahan.filter(s => s.stok <= s.stokMinimum);
  const aman    = stokBahan.filter(s => s.stok > s.stokMinimum);

  function statusStok(item) {
    if (item.stok === 0) return 'habis';
    if (item.stok <= item.stokMinimum) return 'menipis';
    return 'aman';
  }

  return {
    stokBahan,
    riwayatStok,
    menipis,
    aman,
    statusStok,
    update:  updateStok,
    kurangi: kurangiStok,
    tambah:  tambahStok,
    hapus:   hapusStok,
  };
}
