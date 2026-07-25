'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Activity, ShieldCheck, LogOut, Lock, Info, Home, Menu, X } from 'lucide-react';
import { useAuth } from '@/lib/authContext';

export function Navbar() {
  const pathname = usePathname();
  const { isAdminLoggedIn, logoutAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-close mobile menu on route change without triggering DOM race conditions
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: 'Beranda', icon: Home },
    { href: '/tentang-kami', label: 'Tentang Kami', icon: Info },
    { href: '/kelola-pakar', label: 'Portal Admin', icon: Lock },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#e8ded5] transition-all no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#e8ded5] bg-white p-1 shadow-xs transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/images/skin_icon.png"
                alt="SkinDerm Logo"
                fill
                sizes="40px"
                className="object-contain p-1"
                priority
              />
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl text-[#362723] tracking-tight block">
                SkinDerm<span className="text-[#c86d51]">.Expert</span>
              </span>
              <span className="text-[10px] text-[#786158] font-medium tracking-wider uppercase block -mt-1">
                Klinik Diagnostik Kulit Wajah
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-white p-1 rounded-xl border border-[#e8ded5] shadow-2xs">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-150 ${
                    isActive
                      ? 'bg-[#f5ede6] text-[#b85b3b]'
                      : 'text-[#5c4a43] hover:text-[#362723] hover:bg-[#faf8f5]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#c86d51]' : 'text-[#786158]'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Area */}
          <div className="hidden md:flex items-center space-x-3">
            {isAdminLoggedIn ? (
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Admin
                </span>
                <button
                  onClick={logoutAdmin}
                  title="Logout Admin"
                  className="p-2 rounded-lg bg-white border border-[#e8ded5] text-[#5c4a43] hover:bg-[#f5ede6] transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : null}

            <Link
              href="/konsultasi"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-extrabold text-white skin-gradient-btn shadow-sm hover:shadow transition-all"
            >
              <Activity className="w-4 h-4 mr-2" />
              <span>Mulai Konsultasi</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white border border-[#e8ded5] text-[#362723] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#e8ded5] px-4 pt-3 pb-6 space-y-4 shadow-md animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-colors ${
                    isActive
                      ? 'bg-[#f5ede6] text-[#b85b3b]'
                      : 'text-[#5c4a43] hover:bg-[#faf8f5]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#c86d51]' : 'text-[#786158]'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mulai Konsultasi Button inside Drawer */}
          <div className="pt-2">
            <Link
              href="/konsultasi"
              className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl text-xs font-extrabold text-white skin-gradient-btn shadow-sm"
            >
              <Activity className="w-4 h-4 mr-2" />
              <span>Mulai Konsultasi</span>
            </Link>
          </div>

          {isAdminLoggedIn && (
            <div className="pt-3 border-t border-[#e8ded5] flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" /> Admin Logged In
              </span>
              <button
                onClick={() => {
                  logoutAdmin();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#f5ede6] text-xs font-bold text-[#b85b3b]"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
