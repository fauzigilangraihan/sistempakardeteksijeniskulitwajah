'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Activity,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  ScanFace,
  BrainCircuit,
  Stethoscope,
  Award,
  Zap,
} from 'lucide-react';
import { SKIN_TYPES } from '@/data/expertData';

export default function HomePage() {
  return (
    <div className="bg-[#faf8f5] min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-6 pb-12 sm:pt-12 sm:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#e8ded5] shadow-xs flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-12">
            
            {/* Image Container: Order-1 on Mobile (Appears at the TOP on HP!), Order-2 on Desktop */}
            <div className="order-1 md:order-2 w-full md:w-1/2 relative flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md aspect-4/3 sm:aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-4 border-white">
                <Image
                  src="/images/skin_hero.png"
                  alt="Dermatology Skin Care Analysis"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                {/* Floating Badge overlay for high-end feel */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#e8ded5] flex items-center justify-between shadow-sm">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#f5ede6] text-[#c86d51] flex items-center justify-center font-bold text-xs">
                      <ScanFace className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#362723] block">AI Face Scan & CF</span>
                      <span className="text-[10px] text-[#786158]">Deteksi Kemerahan & Sebum</span>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                    Akurat
                  </span>
                </div>
              </div>
            </div>

            {/* Text Content: Order-2 on Mobile, Order-1 on Desktop */}
            <div className="order-2 md:order-1 w-full md:w-1/2 space-y-5 text-center md:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#f5ede6] text-[#b85b3b] text-xs font-extrabold">
                <Sparkles className="w-4 h-4 text-[#c86d51]" />
                <span>Sistem Pakar Kulit Wajah Certainty Factor</span>
              </div>

              <h1 className="text-xl sm:text-4xl lg:text-5xl font-black text-[#362723] leading-tight tracking-tight">
                Identifikasi Jenis Kulit Wajah Secara <span className="text-[#c86d51]">Presisi & Akurat</span>
              </h1>

              <p className="text-[#5c4a43] text-[11px] sm:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
                Ketahui kondisi fisik kulit wajah Anda (Normal, Berminyak, Kering, Kombinasi, atau Sensitif) melalui teknologi pemindaian kamera wajah dan perhitungan Certainty Factor pakar.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
                <Link
                  href="/konsultasi"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-xs font-extrabold text-white skin-gradient-btn shadow-md hover:shadow-lg transition-all"
                >
                  <Activity className="w-4 h-4 mr-2" />
                  <span>Mulai Konsultasi Sekarang</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>

                <Link
                  href="/tentang-kami"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-xs font-bold text-[#5c4a43] bg-white border border-[#e8ded5] hover:bg-[#f5ede6] transition-colors"
                >
                  <span>Pelajari Metode</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-[#e8ded5] grid grid-cols-3 gap-2 text-center md:text-left">
                <div>
                  <span className="text-base sm:text-lg font-black text-[#362723] block">20</span>
                  <span className="text-[11px] text-[#786158]">Gejala Fisik</span>
                </div>
                <div>
                  <span className="text-base sm:text-lg font-black text-[#362723] block">5</span>
                  <span className="text-[11px] text-[#786158]">Jenis Kulit</span>
                </div>
                <div>
                  <span className="text-base sm:text-lg font-black text-[#362723] block">100%</span>
                  <span className="text-[11px] text-[#786158]">Metode CF</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4-Step Easy Workflow Section */}
      <section className="py-10 bg-white border-y border-[#e8ded5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#c86d51]">Alur Konsultasi</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#362723]">4 Langkah Mudah Diagnosa</h2>
            <p className="text-xs sm:text-sm text-[#786158]">Proses Cepat, Akurat, dan Transparan dalam Kurun Waktu 2 Menit</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 sm:p-6 rounded-2xl bg-[#faf8f5] border border-[#e8ded5] space-y-2 sm:space-y-3 relative">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#c86d51] text-white font-extrabold text-[10px] sm:text-xs flex items-center justify-center shadow-xs">
                1
              </span>
              <h3 className="font-bold text-[#362723] text-xs sm:text-sm leading-tight">Ambil Foto</h3>
              <p className="text-[10px] sm:text-xs text-[#5c4a43] leading-relaxed">
                Gunakan kamera langsung HP/Laptop atau unggah foto wajah.
              </p>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#faf8f5] border border-[#e8ded5] space-y-2 sm:space-y-3 relative">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#c86d51] text-white font-extrabold text-[10px] sm:text-xs flex items-center justify-center shadow-xs">
                2
              </span>
              <h3 className="font-bold text-[#362723] text-xs sm:text-sm leading-tight">Pilih Gejala</h3>
              <p className="text-[10px] sm:text-xs text-[#5c4a43] leading-relaxed">
                Tentukan nilai keyakinan untuk gejala yang Anda rasakan.
              </p>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#faf8f5] border border-[#e8ded5] space-y-2 sm:space-y-3 relative">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#c86d51] text-white font-extrabold text-[10px] sm:text-xs flex items-center justify-center shadow-xs">
                3
              </span>
              <h3 className="font-bold text-[#362723] text-xs sm:text-sm leading-tight">Kalkulasi CF</h3>
              <p className="text-[10px] sm:text-xs text-[#5c4a43] leading-relaxed">
                Algoritma pakar mengalikan dan menghitung kombinasi CF.
              </p>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#faf8f5] border border-[#e8ded5] space-y-2 sm:space-y-3 relative">
              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#c86d51] text-white font-extrabold text-[10px] sm:text-xs flex items-center justify-center shadow-xs">
                4
              </span>
              <h3 className="font-bold text-[#362723] text-xs sm:text-sm leading-tight">Hasil Diagnosa</h3>
              <p className="text-[10px] sm:text-xs text-[#5c4a43] leading-relaxed">
                Dapatkan kepastian jenis kulit dan panduan perawatannya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Skin Types Showcase */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#c86d51]">Kategori Kulit</span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#362723]">5 Jenis Kulit Wajah Utama</h2>
            </div>
            <Link
              href="/konsultasi"
              className="inline-flex items-center text-xs font-extrabold text-[#c86d51] hover:underline"
            >
              <span>Cek Jenis Kulit Anda</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 hide-scrollbar">
            {SKIN_TYPES.map((st) => (
              <div
                key={st.id}
                className="min-w-[260px] sm:min-w-0 bg-white p-5 sm:p-6 rounded-2xl border border-[#e8ded5] shadow-xs space-y-3 sm:space-y-4 hover:shadow-md transition-shadow snap-center"
              >
                <div className="flex items-center justify-between border-b border-[#e8ded5] pb-2 sm:pb-3">
                  <div className="flex items-center space-x-2.5">
                    <span
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-white text-[10px] sm:text-xs shadow-xs"
                      style={{ backgroundColor: st.color }}
                    >
                      {st.id}
                    </span>
                    <h3 className="font-extrabold text-[#362723] text-sm sm:text-base">{st.name}</h3>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-bold text-[#786158] bg-[#faf8f5] px-2 py-1 rounded-md border border-[#e8ded5]">
                    {Object.keys(st.symptoms).length} Ciri
                  </span>
                </div>

                <p className="text-[11px] sm:text-xs text-[#5c4a43] leading-relaxed line-clamp-3">
                  {st.description}
                </p>

                <div className="pt-1 sm:pt-2">
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#786158] uppercase tracking-wider block mb-1.5">
                    Solusi:
                  </span>
                  <p className="text-[11px] sm:text-xs text-[#362723] bg-[#faf8f5] p-2.5 sm:p-3 rounded-lg sm:rounded-xl border border-[#e8ded5] italic line-clamp-2">
                    &ldquo;{st.solutions[0]}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#362723] text-white p-8 sm:p-12 rounded-3xl shadow-lg text-center space-y-4 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black">Siap Mengetahui Jenis Kulit Wajah Anda?</h2>
            <p className="text-xs sm:text-sm text-[#f5ede6] leading-relaxed">
              Jalankan pemindaian foto kamera dan tentukan gejala fisik kulit wajah Anda sekarang.
            </p>
            <div className="pt-2">
              <Link
                href="/konsultasi"
                className="inline-flex items-center px-8 py-3.5 rounded-xl text-xs font-black text-[#362723] bg-white hover:bg-[#faf8f5] shadow-md transition-all"
              >
                <Activity className="w-4 h-4 mr-2 text-[#c86d51]" />
                <span>Konsultasi Sekarang</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
