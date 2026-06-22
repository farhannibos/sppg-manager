import { useAppData } from '../contexts/AppDataContext';

export function useTransactions({ dari = null, sampai = null, kategori = null, search = '' } = {}) {
  const { kasTransaksi, tambahKasTransaksi, hapusKasTransaksi, editKasTransaksi, saldoAwal, setSaldoAwal } = useAppData();

  let data = [...kasTransaksi].sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  if (dari)     data = data.filter(t => t.tanggal >= dari);
  if (sampai)   data = data.filter(t => t.tanggal <= sampai);
  if (kategori && kategori !== 'semua') data = data.filter(t => t.kategori === kategori);
  if (search)   data = data.filter(t =>
    t.keterangan.toLowerCase().includes(search.toLowerCase()) ||
    (t.namaBarang ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const totalMasuk  = data.filter(t => t.jenis === 'masuk').reduce((s, t) => s + t.nominal, 0);
  const totalKeluar = data.filter(t => t.jenis === 'keluar').reduce((s, t) => s + t.nominal, 0);
  const saldo       = totalMasuk - totalKeluar;

  const totalMasukSemua  = kasTransaksi.filter(t => t.jenis === 'masuk').reduce((s, t) => s + t.nominal, 0);
  const totalKeluarSemua = kasTransaksi.filter(t => t.jenis === 'keluar').reduce((s, t) => s + t.nominal, 0);
  const saldoSemua       = saldoAwal + totalMasukSemua - totalKeluarSemua;

  // ringkasan pengeluaran per kategori dari data yang sudah difilter
  const ringkasanKategori = data
    .filter(t => t.jenis === 'keluar')
    .reduce((acc, t) => {
      acc[t.kategori] = (acc[t.kategori] ?? 0) + t.nominal;
      return acc;
    }, {});

  function totalBiayaTanggal(tanggal) {
    return kasTransaksi
      .filter(t => t.tanggal === tanggal && t.jenis === 'keluar')
      .reduce((s, t) => s + t.nominal, 0);
  }

  return {
    transaksi: data,
    semua: kasTransaksi,
    totalMasuk,
    totalKeluar,
    saldo,
    saldoSemua,
    saldoAwal,
    setSaldoAwal,
    ringkasanKategori,
    totalBiayaTanggal,
    tambah: tambahKasTransaksi,
    hapus:  hapusKasTransaksi,
    edit:   editKasTransaksi,
  };
}
