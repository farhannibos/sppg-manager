import { createContext, useContext, useState } from 'react';

export const ROLES = {
  pemilik: {
    label: 'Pemilik',
    deskripsi: 'Akses penuh semua fitur',
    iconKey: 'crown',
    warna: 'teal',
    menu: ['dashboard', 'kas', 'hpp', 'piutang', 'bagi-hasil', 'stok', 'menu', 'pengiriman', 'bukti'],
  },
  akuntan: {
    label: 'Akuntan',
    deskripsi: 'Kelola kas, HPP & keuangan',
    iconKey: 'calculator',
    warna: 'indigo',
    menu: ['dashboard', 'kas', 'hpp', 'piutang', 'bagi-hasil'],
  },
  admin: {
    label: 'Admin Dapur',
    deskripsi: 'Kelola stok, menu & pengiriman',
    iconKey: 'chefhat',
    warna: 'amber',
    menu: ['dashboard', 'stok', 'menu', 'pengiriman', 'bukti'],
  },
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('pemilik');

  const NAMA = {
    pemilik: 'Pak Harto',
    akuntan: 'Ibu Siti',
    admin:   'Mas Budi',
  };

  function login(selectedRole) {
    setRole(selectedRole);
    setUser({ nama: NAMA[selectedRole], peran: selectedRole });
  }

  function logout() {
    setUser(null);
  }

  function switchRole(newRole) {
    setRole(newRole);
    setUser({ nama: NAMA[newRole], peran: newRole });
  }

  function hasAccess(route) {
    return ROLES[role]?.menu.includes(route) ?? false;
  }

  return (
    <AuthContext.Provider value={{ user, role, roles: ROLES, login, logout, switchRole, hasAccess }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
