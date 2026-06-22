import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../contexts/AuthContext';
import { Crown, Calculator, ChefHat, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuroraBackground } from '../components/ui/aurora-background';

const ROLE_ICON = { pemilik: Crown, akuntan: Calculator, admin: ChefHat };

const ROLE_COLOR = {
  pemilik: {
    icon: 'bg-teal-50 text-teal-600 ring-1 ring-teal-200/60',
    bar: 'bg-teal-500',
    glow: 'hover:border-teal-300 hover:shadow-teal-100',
    label: 'Semua akses',
  },
  akuntan: {
    icon: 'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200/60',
    bar: 'bg-indigo-500',
    glow: 'hover:border-indigo-300 hover:shadow-indigo-100',
    label: 'Keuangan',
  },
  admin: {
    icon: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200/60',
    bar: 'bg-amber-500',
    glow: 'hover:border-amber-300 hover:shadow-amber-100',
    label: 'Operasional',
  },
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleLogin(role) {
    login(role);
    navigate('/');
  }

  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
        className="relative w-full max-w-xs px-5 py-10"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-9">
          <img
            src="/logobgn.webp"
            alt="Logo BGN"
            className="w-28 h-28 object-contain drop-shadow-lg mb-4"
          />
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">SPPG Manager</h1>
          <p className="text-sm text-slate-400 mt-1">Makan Bergizi Gratis</p>
        </div>

        {/* Role cards */}
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 text-center mb-3">
            Pilih akses untuk masuk
          </p>
          {Object.entries(ROLES).map(([key, r], i) => {
            const Icon = ROLE_ICON[key];
            const color = ROLE_COLOR[key];
            return (
              <motion.button
                key={key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.08, duration: 0.45, ease: 'easeOut' }}
                onClick={() => handleLogin(key)}
                className={`group relative w-full flex items-center gap-4 overflow-hidden bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-2xl pl-5 pr-4 py-3.5 shadow-sm transition-all duration-200 active:scale-[0.98] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 ${color.glow}`}
              >
                <span
                  className={`absolute left-0 top-0 h-full w-1 ${color.bar} transition-all duration-200 group-hover:w-1.5`}
                />
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color.icon}`}>
                  <Icon size={19} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-bold text-slate-800 text-sm leading-tight">{r.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{r.deskripsi}</p>
                </div>
                <ChevronRight
                  size={18}
                  className="text-slate-300 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-slate-400"
                />
              </motion.button>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-400 text-center mt-9 flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Created by Farhan Fauzi
        </p>
      </motion.div>
    </AuroraBackground>
  );
}
