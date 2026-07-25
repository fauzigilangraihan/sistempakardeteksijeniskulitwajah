import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Heart, ExternalLink, UserCheck, MessageSquare } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2c1e1a] text-[#fdfbf7] border-t border-[#3a2723] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Creator Info Col */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-[#e8ded5] bg-white p-1 shadow-md transition-transform group-hover:scale-105">
                <Image
                  src="/images/skin_icon.png"
                  alt="SkinDerm Logo"
                  fill
                  sizes="40px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <span className="font-black text-xl text-white tracking-tight block">
                  SkinDerm<span className="text-[#f5cac3]">.Expert</span>
                </span>
                <span className="text-[10px] text-[#d0b8a8] uppercase tracking-wider block -mt-1">
                  Klinik Diagnostik Kulit Wajah
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#d0b8a8] leading-relaxed max-w-sm">
              Sistem Pakar Identifikasi Jenis Kulit Wajah berbasis Metode Certainty Factor (CF) & Pemindaian Foto Wajah Kamera.
            </p>

            {/* Developer Credit Box */}
            <div className="pt-2">
              <div className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#3a2723] border border-[#523a34] text-xs text-[#f5cac3]">
                <UserCheck className="w-4 h-4 text-[#d97757] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#d0b8a8] block leading-none">Pembuat Sistem:</span>
                  <span className="font-extrabold text-white text-xs">Fauzi Gilang Raihan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigasi Utama */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5cac3]">Navigasi Utama</h4>
            <ul className="space-y-2 text-xs text-[#d0b8a8]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/konsultasi" className="hover:text-white transition-colors">
                  Form Konsultasi & Scan Kamera
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/kelola-pakar" className="hover:text-white transition-colors">
                  Portal Login Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Alamat & Sosial Media */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5cac3]">Alamat & Kontak</h4>
            
            <div className="space-y-2 text-xs text-[#d0b8a8]">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#d97757] shrink-0 mt-0.5" />
                <span>Jl. Raya Utama Klinik Dermatologi No. 123, Indonesia</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#d97757] shrink-0" />
                <span>085852692691</span>
              </div>
            </div>

            <h5 className="text-[11px] font-bold text-white pt-2">Sosial Media Resmi:</h5>
            <div className="flex flex-col space-y-2.5 text-xs">
              <a
                href="https://instagram.com/fauzigilangraihan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-[#d0b8a8] hover:text-[#f5cac3] transition-colors"
              >
                <svg className="w-4 h-4 fill-current text-[#e1306c] shrink-0" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram: @fauzigilangraihan</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <a
                href="https://tiktok.com/@iniujii10"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-[#d0b8a8] hover:text-[#f5cac3] transition-colors"
              >
                <svg className="w-4 h-4 fill-current text-white shrink-0" viewBox="0 0 24 24">
                  <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 1.776 6.335 6.335 0 0 0 4.316 10.741 6.328 6.328 0 0 0 6.543-6.297V9.418a8.21 8.21 0 0 0 4.77 1.526V7.5a4.797 4.797 0 0 1-1.000-.814z" />
                </svg>
                <span>TikTok: @iniujii10</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <a
                href="https://wa.me/6285852692691"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-[#d0b8a8] hover:text-[#f5cac3] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: 085852692691</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-[#3a2723] flex flex-col sm:flex-row items-center justify-between text-xs text-[#d0b8a8] gap-4">
          <p>© {new Date().getFullYear()} SkinDerm.Expert - Sistem Pakar Kulit Wajah. All rights reserved.</p>
          <div className="flex items-center space-x-1.5">
            <span>Dikembangkan oleh</span>
            <span className="font-extrabold text-white">Fauzi Gilang Raihan</span>
            <Heart className="w-3.5 h-3.5 text-[#d97757] fill-[#d97757] ml-1" />
          </div>
        </div>
      </div>
    </footer>
  );
}
