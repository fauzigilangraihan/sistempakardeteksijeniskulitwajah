'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Award,
  Activity,
  ShieldCheck,
  Heart,
  Users,
  CheckCircle2,
  ArrowRight,
  ScanFace,
  BrainCircuit,
  Stethoscope,
} from 'lucide-react';

export default function TentangKamiPage() {
  return (
    <div className="py-12 bg-[#fdfbf7] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e8dcd0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-4 max-w-xl text-center md:text-left z-10">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#f4ebe1] text-[#b85b3b] text-xs font-extrabold">
              <Sparkles className="w-4 h-4" />
              <span>Sistem Pakar Dermatologi Terpercaya</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#2c1e1a] leading-tight">
              Tentang <span className="text-gradient">SkinDerm.Expert</span>
            </h1>
            <p className="text-[#5c443c] text-[11px] sm:text-base leading-relaxed">
              Platform sistem pakar berbasis kecerdasan komputer dan metode matematika Certainty Factor yang membantu Anda mengenali jenis kulit wajah secara presisi, akurat, dan berbasis rekomendasi pakar kecantikan.
            </p>
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4">
              <Link
                href="/konsultasi"
                className="inline-flex items-center px-6 py-3 rounded-2xl text-xs font-extrabold text-white skin-gradient-btn shadow-md hover:shadow-lg transition-all"
              >
                <Activity className="w-4 h-4 mr-2" />
                Mulai Konsultasi Gratis
              </Link>
            </div>
          </div>

          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-xl border-4 border-white shrink-0">
            <Image
              src="/images/skin_hero.png"
              alt="SkinDerm Expert Philosophy"
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
            />
          </div>
        </div>

        {/* 3 Key Pillars Section */}
        <div className="flex overflow-x-auto snap-x snap-mandatory pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 gap-4 sm:gap-6 hide-scrollbar">
          <div className="min-w-[260px] sm:min-w-0 bg-white p-6 sm:p-8 rounded-3xl border border-[#e8dcd0] shadow-sm space-y-3 text-center sm:text-left snap-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#f4ebe1] text-[#b85b3b] flex items-center justify-center mx-auto sm:mx-0 shadow-inner">
              <BrainCircuit className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#2c1e1a]">Metode Certainty Factor</h3>
            <p className="text-[11px] sm:text-xs text-[#6e5249] leading-relaxed">
              Menggunakan perhitungan matematis CF_rule = CF_pakar × CF_user dan iterasi CF_combine sekuensial yang transparan dan dapat di-audit.
            </p>
          </div>

          <div className="min-w-[260px] sm:min-w-0 bg-white p-6 sm:p-8 rounded-3xl border border-[#e8dcd0] shadow-sm space-y-3 text-center sm:text-left snap-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#f4ebe1] text-[#d97757] flex items-center justify-center mx-auto sm:mx-0 shadow-inner">
              <ScanFace className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#2c1e1a]">AI Face Scanner & Kamera</h3>
            <p className="text-[11px] sm:text-xs text-[#6e5249] leading-relaxed">
              Dilengkapi teknologi pemindaian foto wajah langsung melalui WebCam kamera HP/Laptop untuk analisis pori-pori, kadar sebum, dan kelembapan.
            </p>
          </div>

          <div className="min-w-[260px] sm:min-w-0 bg-white p-6 sm:p-8 rounded-3xl border border-[#e8dcd0] shadow-sm space-y-3 text-center sm:text-left snap-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#f4ebe1] text-emerald-600 flex items-center justify-center mx-auto sm:mx-0 shadow-inner">
              <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#2c1e1a]">Rekomendasi Pakar</h3>
            <p className="text-[11px] sm:text-xs text-[#6e5249] leading-relaxed">
              Seluruh aturan jenis kulit disesuaikan dengan standar konsultasi pakar dermatologi.
            </p>
          </div>
        </div>

        {/* Visi & Misi */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-[#e8dcd0] shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="space-y-3 sm:space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#b85b3b]">
              <Award className="w-4 h-4" />
              <span>Visi Kami</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#2c1e1a]">
              Mewujudkan Akses Perawatan Kulit Wajah yang Tepat & Ilmiah
            </h2>
            <p className="text-[11px] sm:text-xs text-[#5c443c] leading-relaxed">
              Kami percaya setiap orang berhak mengetahui kondisi fisik kulit wajah mereka dengan mudah tanpa harus bingung memilih produk kecantikan yang salah.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#b85b3b]">
              <ShieldCheck className="w-4 h-4" />
              <span>Komitmen Kualitas</span>
            </div>
            <ul className="space-y-2 sm:space-y-2.5 text-[11px] sm:text-xs text-[#4a352f]">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d97757] shrink-0 mt-0.5" />
                <span>Zero Scenario mentah, mengutamakan diagnosa nyata berbasis kondisi fisik pasien.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d97757] shrink-0 mt-0.5" />
                <span>Terintegrasi dengan Supabase Database untuk penyimpanan riwayat diagnosa yang aman.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d97757] shrink-0 mt-0.5" />
                <span>Desain mewah skin-tone khas perawatan kulit profesional.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Card */}
        <div className="bg-[#3a2723] text-white p-6 sm:p-10 rounded-3xl shadow-xl text-center space-y-3 sm:space-y-4 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-2 sm:space-y-3">
            <h2 className="text-xl sm:text-3xl font-extrabold">Ingin Mengetahui Jenis Kulit Wajah Anda?</h2>
            <p className="text-[11px] sm:text-sm text-[#f7ede2]">
              Jalankan pemindaian kamera wajah atau pilih gejala kondisi fisik Anda sekarang dalam kurun waktu kurang dari 2 menit.
            </p>
            <div className="pt-2">
              <Link
                href="/konsultasi"
                className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-black text-[#3a2723] bg-[#fdfbf7] hover:bg-[#f4ebe1] shadow-lg transition-all"
              >
                <span>Mulai Identifikasi Jenis Kulit</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
