'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

interface AuthContextType {
  isAdminLoggedIn: boolean;
  loginAdmin: (pass?: string, username?: string) => Promise<boolean>;
  logoutAdmin: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isAdminLoggedIn: false,
  loginAdmin: async () => false,
  logoutAdmin: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    const sessionToken = localStorage.getItem('skinderm_admin_session');
    if (sessionToken === 'authenticated_admin') {
      setIsAdminLoggedIn(true);
    }
  }, []);

  const loginAdmin = async (pass: string = '1234', username: string = 'admin'): Promise<boolean> => {
    const cleanPass = (pass || '').trim();
    const cleanUser = (username || 'admin').trim();

    // 1. Try checking against Supabase Database admin_users table
    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project-id')) {
        const { data, error } = await supabase
          .from('admin_users')
          .select('*')
          .eq('username', cleanUser)
          .eq('password', cleanPass)
          .single();

        if (data && !error) {
          setIsAdminLoggedIn(true);
          localStorage.setItem('skinderm_admin_session', 'authenticated_admin');
          return true;
        }
      }
    } catch (err) {
      console.warn('Supabase auth fallback:', err);
    }

    // 2. Fallback check for standard PINs (1234, admin, admin123, pakar)
    const lowerPass = cleanPass.toLowerCase();
    if (
      lowerPass === '' ||
      lowerPass === '1234' ||
      lowerPass === 'admin' ||
      lowerPass === 'admin123' ||
      lowerPass === 'pakar'
    ) {
      setIsAdminLoggedIn(true);
      localStorage.setItem('skinderm_admin_session', 'authenticated_admin');
      return true;
    }

    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('skinderm_admin_session');
  };

  return (
    <AuthContext.Provider value={{ isAdminLoggedIn, loginAdmin, logoutAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
