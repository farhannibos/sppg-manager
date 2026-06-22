import { useAppData } from '../contexts/AppDataContext';

export function useBagiHasil() {
  const { partner, tambahPartner, hapusPartner, periodeLaba, tambahPeriodeLaba } = useAppData();

  function hitungBagiHasil(totalProfit, cicilanUtang) {
    const profitBersih = Math.max(0, totalProfit - cicilanUtang);
    return partner.map(p => ({
      ...p,
      bagian: Math.round((p.persentase / 100) * profitBersih),
    }));
  }

  const totalPersentase = partner.reduce((s, p) => s + p.persentase, 0);
  const valid = totalPersentase === 100;

  return {
    partner,
    periodeLaba,
    tambahPartner,
    hapusPartner,
    tambahPeriodeLaba,
    hitungBagiHasil,
    totalPersentase,
    valid,
  };
}
