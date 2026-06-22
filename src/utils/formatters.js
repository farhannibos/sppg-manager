export function formatRupiah(amount) {
  if (amount == null || isNaN(amount)) return 'Rp 0';
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.abs(amount));
}

export function formatRupiahCompact(amount) {
  if (amount == null || isNaN(amount)) return 'Rp 0';
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) return 'Rp ' + (abs / 1_000_000_000).toFixed(1) + ' M';
  if (abs >= 1_000_000) return 'Rp ' + (abs / 1_000_000).toFixed(1) + ' jt';
  if (abs >= 1_000) return 'Rp ' + (abs / 1_000).toFixed(0) + ' rb';
  return 'Rp ' + abs;
}

export function formatTanggal(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr + 'T00:00:00');
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

export function formatTanggalPendek(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr + 'T00:00:00');
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
}

export function formatHari(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr + 'T00:00:00');
  return new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', month: 'short' }).format(d);
}

export function selisihHari(tanggalStr) {
  const kirim = new Date(tanggalStr + 'T00:00:00');
  const sekarang = new Date();
  sekarang.setHours(0, 0, 0, 0);
  return Math.floor((sekarang - kirim) / (1000 * 60 * 60 * 24));
}

export function hariIni() {
  return new Date().toISOString().slice(0, 10);
}

export const KATEGORI_LABEL = {
  bahan_baku:  'Bahan Baku',
  gaji:        'Gaji Karyawan',
  gas_listrik: 'Gas & Listrik',
  transport:   'Transport',
  lain_lain:   'Lain-lain',
};

export const KATEGORI_COLOR = {
  bahan_baku:  'bg-blue-100 text-blue-700',
  gaji:        'bg-violet-100 text-violet-700',
  gas_listrik: 'bg-orange-100 text-orange-700',
  transport:   'bg-amber-100 text-amber-700',
  lain_lain:   'bg-slate-100 text-slate-600',
};
