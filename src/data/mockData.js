// ─── KAS HARIAN ───────────────────────────────────────────────
export const kasTransaksiAwal = [
  { id: 'k1',  tanggal: '2026-06-08', jenis: 'masuk',  kategori: 'lain_lain',   keterangan: 'Dana operasional bulan Juni',         nominal: 10000000, namaBarang: null, jumlah: null, satuan: null },
  { id: 'k2',  tanggal: '2026-06-08', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Beli beras premium dari UD Makmur',   nominal: 900000,   namaBarang: 'Beras', jumlah: 100, satuan: 'kg' },
  { id: 'k3',  tanggal: '2026-06-09', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Ayam potong segar',                   nominal: 1200000,  namaBarang: 'Ayam', jumlah: 40, satuan: 'kg' },
  { id: 'k4',  tanggal: '2026-06-09', jenis: 'keluar', kategori: 'gas_listrik', keterangan: 'Isi ulang gas LPG 50kg',              nominal: 500000,   namaBarang: 'Gas LPG', jumlah: 2, satuan: 'tabung' },
  { id: 'k5',  tanggal: '2026-06-10', jenis: 'masuk',  kategori: 'lain_lain',   keterangan: 'Pembayaran BGN periode Mei',          nominal: 28500000, namaBarang: null, jumlah: null, satuan: null },
  { id: 'k6',  tanggal: '2026-06-10', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Sayur-sayuran (bayam, wortel, dll)',  nominal: 380000,   namaBarang: 'Sayuran mix', jumlah: 30, satuan: 'kg' },
  { id: 'k7',  tanggal: '2026-06-10', jenis: 'keluar', kategori: 'gaji',        keterangan: 'Gaji harian 3 pekerja dapur',        nominal: 450000,   namaBarang: null, jumlah: null, satuan: null },
  { id: 'k8',  tanggal: '2026-06-11', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Telur ayam kampung',                 nominal: 660000,   namaBarang: 'Telur', jumlah: 30, satuan: 'kg' },
  { id: 'k9',  tanggal: '2026-06-11', jenis: 'keluar', kategori: 'transport',   keterangan: 'Bensin motor pengiriman 2 hari',     nominal: 120000,   namaBarang: null, jumlah: null, satuan: null },
  { id: 'k10', tanggal: '2026-06-11', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Minyak goreng curah',                nominal: 240000,   namaBarang: 'Minyak goreng', jumlah: 10, satuan: 'liter' },
  { id: 'k11', tanggal: '2026-06-12', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Bumbu dapur lengkap',                nominal: 185000,   namaBarang: 'Bumbu', jumlah: 5, satuan: 'kg' },
  { id: 'k12', tanggal: '2026-06-12', jenis: 'keluar', kategori: 'gaji',        keterangan: 'Gaji harian 3 pekerja dapur',        nominal: 450000,   namaBarang: null, jumlah: null, satuan: null },
  { id: 'k13', tanggal: '2026-06-13', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Ikan lele segar dari kolam lokal',   nominal: 420000,   namaBarang: 'Ikan lele', jumlah: 35, satuan: 'kg' },
  { id: 'k14', tanggal: '2026-06-13', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Tahu dan tempe',                    nominal: 280000,   namaBarang: 'Tahu tempe', jumlah: 20, satuan: 'kg' },
  { id: 'k15', tanggal: '2026-06-13', jenis: 'keluar', kategori: 'gas_listrik', keterangan: 'Listrik dapur bulan Juni (cicilan)',  nominal: 320000,   namaBarang: null, jumlah: null, satuan: null },
  { id: 'k16', tanggal: '2026-06-14', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Beras premium 80kg',                nominal: 720000,   namaBarang: 'Beras', jumlah: 80, satuan: 'kg' },
  { id: 'k17', tanggal: '2026-06-14', jenis: 'keluar', kategori: 'bahan_baku',  keterangan: 'Daging sapi pilihan',               nominal: 1800000,  namaBarang: 'Daging sapi', jumlah: 15, satuan: 'kg' },
  { id: 'k18', tanggal: '2026-06-14', jenis: 'keluar', kategori: 'gaji',        keterangan: 'Gaji harian 3 pekerja dapur',       nominal: 450000,   namaBarang: null, jumlah: null, satuan: null },
];

// ─── DATA PORSI HARIAN (untuk HPP) ────────────────────────────
export const porsiHarianAwal = [
  { id: 'p1', tanggal: '2026-06-08', jumlahPorsi: 480, tarifBGN: 20000 },
  { id: 'p2', tanggal: '2026-06-09', jumlahPorsi: 495, tarifBGN: 20000 },
  { id: 'p3', tanggal: '2026-06-10', jumlahPorsi: 500, tarifBGN: 20000 },
  { id: 'p4', tanggal: '2026-06-11', jumlahPorsi: 488, tarifBGN: 20000 },
  { id: 'p5', tanggal: '2026-06-12', jumlahPorsi: 510, tarifBGN: 20000 },
  { id: 'p6', tanggal: '2026-06-13', jumlahPorsi: 502, tarifBGN: 20000 },
  { id: 'p7', tanggal: '2026-06-14', jumlahPorsi: 505, tarifBGN: 20000 },
];

// ─── PIUTANG BGN ───────────────────────────────────────────────
export const piutangAwal = [
  { id: 'pi1', periodePenagihan: 'April 2026', jumlahPorsi: 9800, nilaiTagihan: 196000000, tanggalKirimInvoice: '2026-05-05', status: 'lunas' },
  { id: 'pi2', periodePenagihan: 'Mei 2026',   jumlahPorsi: 10200, nilaiTagihan: 204000000, tanggalKirimInvoice: '2026-06-03', status: 'belum' },
  { id: 'pi3', periodePenagihan: 'Maret 2026', jumlahPorsi: 9500, nilaiTagihan: 190000000, tanggalKirimInvoice: '2026-04-04', status: 'lunas' },
];

// ─── BAGI HASIL ────────────────────────────────────────────────
export const partnerAwal = [
  { id: 'bh1', nama: 'Pak Harto',    persentase: 50 },
  { id: 'bh2', nama: 'Bu Sari',      persentase: 30 },
  { id: 'bh3', nama: 'Mas Dodik',    persentase: 20 },
];

export const periodeLabaAwal = [
  { id: 'pl1', periode: 'Q1 2026 (Jan–Mar)', totalProfit: 18500000, cicilanUtang: 5000000 },
  { id: 'pl2', periode: 'Q2 2026 (Apr–Jun)', totalProfit: 22000000, cicilanUtang: 5000000 },
];

// ─── STOK BAHAN ────────────────────────────────────────────────
export const stokBahanAwal = [
  { id: 's1',  nama: 'Beras',           satuan: 'kg',    stok: 85,   stokMinimum: 50, kategori: 'karbohidrat' },
  { id: 's2',  nama: 'Ayam potong',     satuan: 'kg',    stok: 12,   stokMinimum: 20, kategori: 'protein' },
  { id: 's3',  nama: 'Daging sapi',     satuan: 'kg',    stok: 8,    stokMinimum: 10, kategori: 'protein' },
  { id: 's4',  nama: 'Ikan lele',       satuan: 'kg',    stok: 22,   stokMinimum: 15, kategori: 'protein' },
  { id: 's5',  nama: 'Telur ayam',      satuan: 'kg',    stok: 15,   stokMinimum: 20, kategori: 'protein' },
  { id: 's6',  nama: 'Tahu',            satuan: 'kg',    stok: 25,   stokMinimum: 10, kategori: 'protein' },
  { id: 's7',  nama: 'Tempe',           satuan: 'kg',    stok: 18,   stokMinimum: 10, kategori: 'protein' },
  { id: 's8',  nama: 'Bayam',           satuan: 'kg',    stok: 5,    stokMinimum: 10, kategori: 'sayuran' },
  { id: 's9',  nama: 'Wortel',          satuan: 'kg',    stok: 12,   stokMinimum: 8,  kategori: 'sayuran' },
  { id: 's10', nama: 'Minyak goreng',   satuan: 'liter', stok: 15,   stokMinimum: 10, kategori: 'bumbu' },
  { id: 's11', nama: 'Gas LPG',         satuan: 'tabung',stok: 3,    stokMinimum: 2,  kategori: 'energi' },
  { id: 's12', nama: 'Bumbu lengkap',   satuan: 'kg',    stok: 4,    stokMinimum: 3,  kategori: 'bumbu' },
];

// ─── RIWAYAT STOK ─────────────────────────────────────────────
export const riwayatStokAwal = [
  { id: 'rs1', stokId: 's1',  namaBahan: 'Beras',        tipe: 'kurangi', jumlah: 15, stokSebelum: 100, stokSesudah: 85, keterangan: 'Pemakaian masak hari ini',  waktu: '14/06/2026, 06:30' },
  { id: 'rs2', stokId: 's2',  namaBahan: 'Ayam potong',  tipe: 'kurangi', jumlah: 18, stokSebelum: 30,  stokSesudah: 12, keterangan: 'Pemakaian masak',           waktu: '14/06/2026, 06:35' },
  { id: 'rs3', stokId: 's11', namaBahan: 'Gas LPG',      tipe: 'kurangi', jumlah: 1,  stokSebelum: 4,   stokSesudah: 3,  keterangan: 'Pemakaian dapur',           waktu: '13/06/2026, 07:00' },
  { id: 'rs4', stokId: 's1',  namaBahan: 'Beras',        tipe: 'tambah',  jumlah: 80, stokSebelum: 5,   stokSesudah: 85, keterangan: 'Restok dari UD Makmur',     waktu: '13/06/2026, 08:00' },
  { id: 'rs5', stokId: 's8',  namaBahan: 'Bayam',        tipe: 'kurangi', jumlah: 10, stokSebelum: 15,  stokSesudah: 5,  keterangan: 'Pemakaian masak',           waktu: '13/06/2026, 06:40' },
];

// ─── MENU HARIAN ───────────────────────────────────────────────
export const menuHarianAwal = [
  { id: 'm1', tanggal: '2026-06-14', menu: 'Nasi, Ayam goreng bumbu kuning, Tempe orek, Sayur sop, Buah pisang', jumlahPorsiRencana: 505 },
  { id: 'm2', tanggal: '2026-06-13', menu: 'Nasi, Ikan lele goreng, Tahu bacem, Capcay, Buah semangka',          jumlahPorsiRencana: 502 },
  { id: 'm3', tanggal: '2026-06-12', menu: 'Nasi, Daging sapi tumis, Tempe goreng, Sayur asem, Buah jeruk',      jumlahPorsiRencana: 510 },
  { id: 'm4', tanggal: '2026-06-11', menu: 'Nasi, Telur balado, Tahu goreng, Sayur bayam bening, Buah melon',    jumlahPorsiRencana: 488 },
];

// ─── SEKOLAH PENERIMA ──────────────────────────────────────────
export const daftarSekolah = [
  { id: 'sk1', nama: 'SDN Sukamaju 1',    jumlahSiswa: 120, kelas: 'I–VI',   alamat: 'Jl. Pahlawan No. 12' },
  { id: 'sk2', nama: 'SDN Sukamaju 2',    jumlahSiswa: 105, kelas: 'I–VI',   alamat: 'Jl. Merdeka No. 8' },
  { id: 'sk3', nama: 'SDN Harapan Baru',  jumlahSiswa: 95,  kelas: 'I–VI',   alamat: 'Jl. Raya Baru No. 45' },
  { id: 'sk4', nama: 'MI Nurul Iman',     jumlahSiswa: 110, kelas: 'I–VI',   alamat: 'Jl. Pesantren No. 3' },
  { id: 'sk5', nama: 'SDN Cempaka Putih', jumlahSiswa: 88,  kelas: 'I–VI',   alamat: 'Jl. Cempaka No. 17' },
];

// ─── PENGIRIMAN ────────────────────────────────────────────────
export const pengirimanAwal = [
  { id: 'pg1', tanggal: '2026-06-14', sekolahId: 'sk1', sekolahNama: 'SDN Sukamaju 1',    porsiDikirim: 120, jamKirim: '06:45', status: 'terkirim', catatan: '' },
  { id: 'pg2', tanggal: '2026-06-14', sekolahId: 'sk2', sekolahNama: 'SDN Sukamaju 2',    porsiDikirim: 105, jamKirim: '07:00', status: 'terkirim', catatan: '' },
  { id: 'pg3', tanggal: '2026-06-14', sekolahId: 'sk3', sekolahNama: 'SDN Harapan Baru',  porsiDikirim: 95,  jamKirim: '07:10', status: 'proses',   catatan: '' },
  { id: 'pg4', tanggal: '2026-06-14', sekolahId: 'sk4', sekolahNama: 'MI Nurul Iman',     porsiDikirim: 110, jamKirim: '07:20', status: 'belum',    catatan: '' },
  { id: 'pg5', tanggal: '2026-06-14', sekolahId: 'sk5', sekolahNama: 'SDN Cempaka Putih', porsiDikirim: 88,  jamKirim: '07:30', status: 'belum',    catatan: '' },
  { id: 'pg6', tanggal: '2026-06-13', sekolahId: 'sk1', sekolahNama: 'SDN Sukamaju 1',    porsiDikirim: 120, jamKirim: '06:50', status: 'terkirim', catatan: 'Makanan diterima tepat waktu' },
  { id: 'pg7', tanggal: '2026-06-13', sekolahId: 'sk2', sekolahNama: 'SDN Sukamaju 2',    porsiDikirim: 105, jamKirim: '07:05', status: 'terkirim', catatan: '' },
  { id: 'pg8', tanggal: '2026-06-13', sekolahId: 'sk3', sekolahNama: 'SDN Harapan Baru',  porsiDikirim: 95,  jamKirim: '07:15', status: 'terkirim', catatan: '' },
  { id: 'pg9', tanggal: '2026-06-13', sekolahId: 'sk4', sekolahNama: 'MI Nurul Iman',     porsiDikirim: 110, jamKirim: '07:25', status: 'terkirim', catatan: '5 porsi dikembalikan' },
  { id: 'pg10',tanggal: '2026-06-13', sekolahId: 'sk5', sekolahNama: 'SDN Cempaka Putih', porsiDikirim: 88,  jamKirim: '07:35', status: 'terkirim', catatan: '' },
];

// ─── BUKTI TERIMA ──────────────────────────────────────────────
export const buktiTerimaAwal = [
  { id: 'bt1', tanggal: '2026-06-13', sekolahNama: 'SDN Sukamaju 1', foto: null, sudahTandaTangan: true,  catatan: 'Makanan diterima dalam kondisi baik' },
  { id: 'bt2', tanggal: '2026-06-13', sekolahNama: 'SDN Sukamaju 2', foto: null, sudahTandaTangan: true,  catatan: '' },
  { id: 'bt3', tanggal: '2026-06-13', sekolahNama: 'SDN Harapan Baru', foto: null, sudahTandaTangan: false, catatan: '' },
];
