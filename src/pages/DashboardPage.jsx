import { useAuth } from '../contexts/AuthContext';
import { useTransactions } from '../hooks/useTransactions';
import { useHPP } from '../hooks/useHPP';
import { usePiutang } from '../hooks/usePiutang';
import { useStok } from '../hooks/useStok';
import { usePengiriman } from '../hooks/usePengiriman';
import { useMenu } from '../hooks/useMenu';
import StatCard from '../components/ui/StatCard';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { formatRupiah, formatRupiahCompact, formatTanggalPendek, KATEGORI_LABEL, KATEGORI_COLOR, hariIni } from '../utils/formatters';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, CheckCircle, AlertTriangle, XCircle, Info, Wallet, Landmark, Utensils, Package, Truck } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const v = payload[0]?.value ?? 0;
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 px-3 py-2 text-sm">
      <p className="font-semibold text-slate-600 dark:text-slate-300 text-xs mb-1">{label}</p>
      <p className={`font-bold ${v >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
        {v >= 0 ? '+' : ''}{formatRupiah(v)}
      </p>
    </div>
  );
};

const ALERT_STYLE = {
  danger:  { bg: 'bg-rose-50 dark:bg-rose-900/30',   border: 'border-rose-200 dark:border-rose-700',   icon: <XCircle size={16} className="text-rose-600 dark:text-rose-400 shrink-0" />,     title: 'text-rose-800 dark:text-rose-200',   desc: 'text-rose-600 dark:text-rose-400',   dot: 'bg-rose-500' },
  warning: { bg: 'bg-amber-50 dark:bg-amber-900/30',  border: 'border-amber-200 dark:border-amber-700',  icon: <AlertTriangle size={16} className="text-amber-600 dark:text-amber-400 shrink-0" />, title: 'text-amber-800 dark:text-amber-200', desc: 'text-amber-600 dark:text-amber-400', dot: 'bg-amber-400' },
  info:    { bg: 'bg-blue-50 dark:bg-blue-900/30',    border: 'border-blue-200 dark:border-blue-700',    icon: <Info size={16} className="text-blue-600 dark:text-blue-400 shrink-0" />,          title: 'text-blue-800 dark:text-blue-200',  desc: 'text-blue-600 dark:text-blue-400',  dot: 'bg-blue-400' },
};

export default function DashboardPage() {
  const { role } = useAuth();
  const { saldoSemua, semua: kasData }  = useTransactions({});
  const { hppHariIni, dataGrafik }      = useHPP();
  const { piutang, totalBelumDibayar }  = usePiutang();
  const { stokBahan, menipis }          = useStok();
  const { dataHariIni, sudahKirim, totalSekolah } = usePengiriman();
  const { menuUntukTanggal }            = useMenu();

  const today        = hariIni();
  const hppInfo      = hppHariIni;
  const isUntung     = hppInfo?.untung ?? true;
  const porsiHariIni = hppInfo?.jumlahPorsi ?? 0;
  const menuHariIni  = menuUntukTanggal(today);

  const transaksiTerbaru = [...kasData]
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
    .slice(0, 5);

  const grafikData = dataGrafik.map(d => ({
    name: formatTanggalPendek(d.tanggal).split(' ').slice(0, 2).join(' '),
    nilai: d.totalUntung,
  }));

  const alerts = [];
  const isAkuntan = role === 'akuntan' || role === 'pemilik';
  const isAdmin   = role === 'admin'   || role === 'pemilik';

  const habis = stokBahan.filter(s => s.stok === 0);
  if (isAdmin && habis.length > 0) alerts.push({ level: 'danger', title: `${habis.length} bahan stok habis`, desc: habis.map(s => s.nama).join(', ') });
  if (isAdmin && menipis.length > 0) alerts.push({ level: 'warning', title: `${menipis.length} bahan stok menipis`, desc: menipis.map(s => `${s.nama} (${s.stok} ${s.satuan})`).join(', ') });

  const piutangTelat = piutang.filter(p => p.status === 'belum' && p.telatHari > 30);
  if (isAkuntan && piutangTelat.length > 0) alerts.push({ level: 'danger', title: `${piutangTelat.length} tagihan BGN menunggak`, desc: piutangTelat.map(p => `${p.periodePenagihan} (${p.telatHari} hari)`).join(', ') });
  if (isAkuntan && hppInfo && !hppInfo.untung) alerts.push({ level: 'warning', title: 'HPP hari ini merugi', desc: `Rugi ${formatRupiah(Math.abs(Math.round(hppInfo.margin)))}/porsi • Total ${formatRupiahCompact(Math.abs(hppInfo.totalUntung))}` });
  if (isAdmin && totalSekolah > 0 && sudahKirim < totalSekolah) alerts.push({ level: 'info', title: `${totalSekolah - sudahKirim} sekolah belum menerima`, desc: `${sudahKirim} dari ${totalSekolah} pengiriman selesai hari ini` });

  const adaDanger  = alerts.some(a => a.level === 'danger');
  const statusOk   = alerts.length === 0;

  return (
    <div className="space-y-5">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100">Selamat datang</h1>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-slate-500 dark:text-slate-400 text-sm">{formatTanggalPendek(today)}</p>
          <span className="text-slate-300 dark:text-slate-600">•</span>
          {statusOk ? (
            <span className="flex items-center gap-1 text-sm text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle size={13} /> Semua berjalan baik
            </span>
          ) : (
            <span className={`flex items-center gap-1 text-sm font-semibold ${adaDanger ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'}`}>
              <AlertTriangle size={13} />
              {alerts.length} hal perlu diperhatikan
            </span>
          )}
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="space-y-2 animate-fade-in-up">
          {alerts.map((alert, i) => {
            const s = ALERT_STYLE[alert.level];
            return (
              <div key={i} className={`flex items-start gap-3 rounded-2xl border-2 px-4 py-3 ${s.bg} ${s.border}`}>
                {s.icon}
                <div className="min-w-0">
                  <p className={`text-sm font-bold ${s.title}`}>{alert.title}</p>
                  <p className={`text-xs mt-0.5 truncate ${s.desc}`}>{alert.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {isAkuntan && (
          <>
            <StatCard icon={<Wallet size={18} />}                                      label="Saldo Kas"          value={formatRupiahCompact(saldoSemua)}                                                     sub="Total semua transaksi"  color="teal"                       animate className="animate-delay-100" />
            <StatCard icon={isUntung ? <TrendingUp size={18} /> : <TrendingDown size={18} />} label="Untung/Rugi Hari Ini" value={hppInfo ? formatRupiahCompact(hppInfo.totalUntung) : 'Belum ada data'} sub={hppInfo ? `${formatRupiah(Math.round(hppInfo.margin))}/porsi` : '-'} color={isUntung?'emerald':'rose'} animate className="animate-delay-150" />
            <StatCard icon={<Landmark size={18} />}                                    label="Piutang di BGN"     value={formatRupiahCompact(totalBelumDibayar)}                                               sub="Belum dibayar BGN"      color="amber"                      animate className="animate-delay-200" />
          </>
        )}
        {isAdmin && (
          <>
            <StatCard icon={<Utensils size={18} />} label="Porsi Hari Ini"     value={porsiHariIni ? porsiHariIni.toLocaleString('id-ID') : '-'}                           sub="porsi dimasak"          color="indigo"                     animate className="animate-delay-250" />
            <StatCard icon={<Package size={18} />} label="Stok Menipis"        value={`${menipis.length} bahan`}                                                           sub={menipis.length > 0 ? menipis.slice(0,2).map(s=>s.nama).join(', ') : 'Semua stok aman'} color={menipis.length>0?'rose':'emerald'} animate className="animate-delay-300" />
            <StatCard icon={<Truck size={18} />}   label="Pengiriman Hari Ini" value={totalSekolah > 0 ? `${sudahKirim}/${totalSekolah} sekolah` : 'Belum ada jadwal'}     sub="sudah terkirim"         color={sudahKirim===totalSekolah&&totalSekolah>0?'emerald':'teal'} animate className="animate-delay-350" />
          </>
        )}
      </div>

      {isAdmin && (
        <Card className="animate-fade-in-up animate-delay-200">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Menu Hari Ini</h2>
            <span className="text-xs text-slate-400 dark:text-slate-500">{formatTanggalPendek(today)}</span>
          </div>
          {menuHariIni ? (
            <>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {menuHariIni.menu.split(',').map((item, i) => (
                  <span key={i} className="text-xs bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 font-medium px-2.5 py-1 rounded-lg border border-teal-100 dark:border-teal-800">
                    {item.trim()}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <Utensils size={11} className="text-slate-400 shrink-0" />
                <p className="text-xs text-slate-400 dark:text-slate-500">{menuHariIni.jumlahPorsiRencana.toLocaleString('id-ID')} porsi rencana</p>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-400 dark:text-slate-500 italic">Menu belum diinput untuk hari ini</p>
          )}
        </Card>
      )}

      {isAkuntan && (
        <Card className="animate-fade-in-up animate-delay-250">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-slate-800 dark:text-slate-100">Tren Untung/Rugi</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">7 hari terakhir</p>
            </div>
            <Badge variant={isUntung ? 'success' : 'danger'}>
              {isUntung ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {isUntung ? 'Untung' : 'Rugi'}
            </Badge>
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={grafikData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={0} stroke="#334155" strokeDasharray="4 4" />
                <Line type="monotone" dataKey="nilai" stroke="#0d9488" strokeWidth={2.5}
                  dot={{ fill: '#0d9488', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#0d9488' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {isAkuntan && (
        <Card className="animate-fade-in-up animate-delay-300">
          <h2 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Transaksi Terbaru</h2>
          <div className="flex flex-col gap-2">
            {transaksiTerbaru.length === 0 ? (
              <p className="text-sm text-slate-400 dark:text-slate-500 text-center py-4">Belum ada transaksi</p>
            ) : transaksiTerbaru.map(t => (
              <div key={t.id} className="flex items-center gap-3 py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 ${t.jenis === 'masuk' ? 'bg-emerald-100 dark:bg-emerald-900/40' : 'bg-rose-100 dark:bg-rose-900/40'}`}>
                  {t.jenis === 'masuk' ? <ArrowUpRight size={16} className="text-emerald-600 dark:text-emerald-400" /> : <ArrowDownRight size={16} className="text-rose-600 dark:text-rose-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">{t.keterangan}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${KATEGORI_COLOR[t.kategori]}`}>
                      {KATEGORI_LABEL[t.kategori]}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">{formatTanggalPendek(t.tanggal)}</span>
                  </div>
                </div>
                <p className={`text-sm font-bold tabular-nums shrink-0 ${t.jenis === 'masuk' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {t.jenis === 'masuk' ? '+' : '-'}{formatRupiahCompact(t.nominal)}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {isAdmin && dataHariIni.length > 0 && (
        <Card className="animate-fade-in-up animate-delay-400">
          <h2 className="font-bold text-slate-800 dark:text-slate-100 mb-4">Pengiriman Hari Ini</h2>
          <div className="flex flex-col gap-2">
            {dataHariIni.map(p => (
              <div key={p.id} className="flex items-center gap-3 py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  p.status === 'terkirim' ? 'bg-emerald-500' :
                  p.status === 'proses'   ? 'bg-amber-500 animate-pulse' : 'bg-slate-300 dark:bg-slate-600'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{p.sekolahNama}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{p.porsiDikirim} porsi</p>
                </div>
                <Badge variant={p.status === 'terkirim' ? 'success' : p.status === 'proses' ? 'warning' : 'default'}>
                  {p.status === 'terkirim' ? 'Terkirim' : p.status === 'proses' ? 'Proses' : 'Belum'}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
