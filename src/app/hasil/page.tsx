'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { calculateCertaintyFactor, DiagnosisSummary } from '@/lib/certaintyFactor';
import { SYMPTOMS, CERTAINTY_OPTIONS } from '@/data/expertData';
import {
  Sparkles,
  CheckCircle2,
  Printer,
  RotateCcw,
  AlertTriangle,
  Award,
  ScanFace,
  UserCheck,
  Calculator,
  ArrowRight,
} from 'lucide-react';

export default function HasilPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<DiagnosisSummary | null>(null);
  const [patientName, setPatientName] = useState('Pasien');
  const [faceImage, setFaceImage] = useState<string | null>(null);
  const [scanNotice, setScanNotice] = useState<string | null>(null);
  const [timestamp, setTimestamp] = useState('');

  const [formattedDate, setFormattedDate] = useState<string>('');

  useEffect(() => {
    let rawPayload = localStorage.getItem('skin_cf_diagnosis_payload');
    if (!rawPayload) {
      rawPayload = sessionStorage.getItem('skin_cf_diagnosis_payload');
    }

    if (!rawPayload) {
      router.push('/konsultasi');
      return;
    }

    try {
      const parsed = JSON.parse(rawPayload);
      setPatientName(parsed.patientName || 'Pasien');
      setFaceImage(parsed.faceImage || null);
      setScanNotice(parsed.scanNotice || null);
      const ts = parsed.timestamp || new Date().toISOString();
      setTimestamp(ts);
      setFormattedDate(new Date(ts).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' }));

      const diagSummary = calculateCertaintyFactor(parsed.answers || {});
      setSummary(diagSummary);
    } catch (e) {
      console.error(e);
      router.push('/konsultasi');
    }
  }, [router]);

  if (!summary) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7]">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#d97757]/10 text-[#d97757] flex items-center justify-center mx-auto animate-spin">
            <Sparkles className="w-6 h-6" />
          </div>
          <p className="text-[#5c443c] text-sm font-bold">Menghitung Hasil Analisis Certainty Factor...</p>
        </div>
      </div>
    );
  }

  const topResult = summary.topResult;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-6 sm:py-10 bg-[#faf8f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        
        {/* Professional Clinical Letterhead (Visible ONLY on PDF print) */}
        <div className="hidden print:block border-b-4 border-[#362723] pb-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative w-16 h-16 border-2 border-[#e8ded5] bg-white p-1 rounded-xl flex items-center justify-center">
                <img
                  src="/images/skin_icon.png"
                  alt="SkinDerm Logo"
                  className="object-contain w-12 h-12"
                />
              </div>
              <div>
                <h1 className="text-2xl font-black text-[#362723] tracking-tight uppercase">
                  SkinDerm<span className="text-[#c86d51]">.Expert</span>
                </h1>
                <p className="text-xs text-[#786158] font-bold tracking-widest uppercase">
                  Klinik Diagnostik Kulit Wajah
                </p>
                <p className="text-[10px] text-[#5c4a43] mt-0.5">
                  Alamat: Sleman, Yogyakarta, Indonesia | Telp: +62 858-5269-2691
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 rounded-full bg-[#f5ede6] text-[#b85b3b] text-[10px] font-extrabold border border-[#e8ded5]">
                Laporan Hasil Diagnosa Pakar
              </span>
              <p className="text-[10px] text-[#5c4a43] mt-2 font-mono">
                Tanggal: {formattedDate}
              </p>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <h2 className="text-xl font-bold text-[#2c1e1a] uppercase tracking-wide">
              Hasil Identifikasi Jenis Kulit Wajah
            </h2>
            {patientName && patientName.trim().toLowerCase() !== 'pasien' && (
              <p className="text-sm font-semibold text-[#5c443c] mt-1">
                Nama Pengguna: <span className="text-[#2c1e1a] font-extrabold">{patientName}</span>
              </p>
            )}
          </div>
        </div>

        {/* Printable Header (Web only) */}
        <div className="bg-white p-5 sm:p-8 rounded-3xl border border-[#e8dcd0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f4ebe1] text-[#b85b3b] text-[10px] sm:text-xs font-bold mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>Laporan Hasil Diagnosa Pakar</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-[#2c1e1a]">
              Hasil Identifikasi Jenis Kulit Wajah
            </h1>
            <p className="text-[#846056] text-[11px] sm:text-sm mt-1">
              {patientName && patientName.trim().toLowerCase() !== 'pasien' ? (
                <>
                  Nama: <span className="font-bold text-[#2c1e1a]">{patientName}</span> |{' '}
                </>
              ) : null}
              Tanggal: {formattedDate}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 no-print">
            <button
              onClick={handlePrint}
              className="inline-flex items-center px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[10px] sm:text-xs font-bold text-[#4a352f] bg-white border border-[#e8dcd0] hover:bg-[#f7ede2] shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-[#846056]" />
              Cetak / PDF
            </button>
            <Link
              href="/detail-perhitungan"
              className="inline-flex items-center px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[10px] sm:text-xs font-bold text-[#b85b3b] bg-[#f4ebe1] hover:bg-[#e8dcd0] border border-[#e8dcd0] transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Audit CF
            </Link>
            <Link
              href="/konsultasi"
              className="inline-flex items-center px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[10px] sm:text-xs font-bold text-white skin-gradient-btn shadow-md shadow-[#d97757]/20 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Konsultasi Ulang
            </Link>
          </div>
        </div>

        {/* Dedicated User Profile & Scanned Face Card (Single place for face photo) */}
        {faceImage && (
          <div className="bg-white rounded-3xl p-5 sm:p-8 border-2 border-[#d97757]/30 shadow-md flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="relative w-28 h-28 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shadow-lg border-2 border-[#d97757] shrink-0">
              <Image src={faceImage} alt="Foto Wajah Anda" fill sizes="160px" className="object-cover" />
            </div>

            <div className="space-y-2 sm:space-y-3 text-center sm:text-left flex-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] sm:text-xs font-bold">
                <ScanFace className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
                <span>Foto Pemindaian Wajah Anda Terverifikasi</span>
              </div>
              <div>
                {patientName && patientName.trim().toLowerCase() !== 'pasien' && (
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#2c1e1a] mb-1">
                    Nama: {patientName}
                  </h3>
                )}
                <p className="text-[11px] sm:text-xs text-[#846056]">
                  Foto Wajah Berhasil Diambil dan Dihubungkan ke Analisis Certainty Factor
                </p>
              </div>
              {scanNotice && (
                <div className="p-2 sm:p-3 rounded-xl bg-[#fbeee8] border border-[#f5cac3] text-[10px] sm:text-xs text-[#b85b3b] font-medium">
                  {scanNotice}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Winner Top Result Card */}
        {topResult ? (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e8dcd0] shadow-lg relative overflow-hidden">
            <div
              className="absolute top-0 left-0 right-0 h-3"
              style={{ backgroundColor: topResult.skinType.color }}
            />

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pt-2">
              <div className="space-y-3 flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#d97757]">
                    Kesimpulan Utama Diagnosa Pakar
                  </span>
                  {faceImage && (
                    <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <UserCheck className="w-3 h-3 mr-1 text-emerald-600" /> Terhubung Foto Wajah
                    </span>
                  )}
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-[#2c1e1a]">
                  {topResult.skinType.name}
                </h2>
                <p className="text-[#5c443c] text-sm leading-relaxed max-w-xl">
                  {topResult.skinType.description}
                </p>
              </div>

              {/* Score Badge & Skin Type Icon (No photo duplication) */}
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm border border-[#e8dcd0] relative shrink-0 bg-[#f4ebe1] p-3 flex items-center justify-center">
                  <Image
                    src="/images/skin_icon.png"
                    alt="Icon Jenis Kulit"
                    fill
                    sizes="80px"
                    className="object-contain p-2"
                  />
                </div>
                <div className="p-5 rounded-2xl bg-[#fdfbf7] border border-[#e8dcd0] text-center min-w-[160px] shrink-0">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#846056]">
                    Tingkat Kepastian (CF)
                  </span>
                  <div
                    className="text-4xl font-black mt-1"
                    style={{ color: topResult.skinType.color }}
                  >
                    {topResult.finalPercentage}%
                  </div>
                  <span className="text-[11px] text-[#846056] font-mono mt-1 block">
                    Nilai CF Combine: {topResult.finalCf}
                  </span>
                </div>
              </div>
            </div>

            {/* Solusi Perawatan */}
            <div className="mt-8 pt-6 border-t border-[#e8dcd0]">
              <h3 className="text-base font-bold text-[#2c1e1a] mb-4 flex items-center">
                <CheckCircle2 className="w-5 h-5 text-[#d97757] mr-2" />
                Solusi & Rekomendasi Perawatan Kulit Pakar:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topResult.skinType.solutions.map((solusi, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#fdfbf7] border border-[#e8dcd0] text-xs text-[#4a352f] flex items-start space-x-3"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#f4ebe1] text-[#b85b3b] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{solusi}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#fbeee8] rounded-3xl p-8 border border-[#f5cac3] text-center space-y-3">
            <AlertTriangle className="w-10 h-10 text-[#d97757] mx-auto" />
            <h2 className="text-lg font-bold text-[#2c1e1a]">Tidak Ada Jenis Kulit yang Teridentifikasi</h2>
            <p className="text-xs text-[#5c443c] max-w-md mx-auto">
              Semua nilai Certainty Factor menghasilkan 0%. Silakan pilih gejala yang sesuai dengan kondisi fisik Anda.
            </p>
            <Link
              href="/konsultasi"
              className="inline-flex items-center px-5 py-2.5 rounded-xl text-xs font-bold text-white skin-gradient-btn"
            >
              Ulangi Konsultasi
            </Link>
          </div>
        )}

        {/* All Skin Types Percentage Comparison */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e8dcd0] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#2c1e1a]">Perbandingan Tingkat Kepastian 5 Jenis Kulit</h3>
            <span className="text-xs text-[#846056] font-mono">Metode: Certainty Factor</span>
          </div>

          <div className="space-y-3">
            {summary.results.map((res) => (
              <div key={res.skinType.id} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-[#2c1e1a]">
                    {res.skinType.name} <span className="text-[11px] text-[#846056] font-mono">({res.skinType.id})</span>
                  </span>
                  <span className="font-bold font-mono" style={{ color: res.skinType.color }}>
                    {res.finalPercentage}% <span className="text-[10px] font-normal text-[#846056]">({res.finalCf})</span>
                  </span>
                </div>
                <div className="w-full h-3 bg-[#f4ebe1] rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-500 rounded-full"
                    style={{
                      width: `${Math.max(res.finalPercentage, 2)}%`,
                      backgroundColor: res.skinType.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Symptoms List */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e8dcd0] shadow-sm space-y-3">
          <h3 className="text-base font-bold text-[#2c1e1a]">Gejala & Tingkat Keyakinan Pengguna</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SYMPTOMS.map((symptom) => {
              const val = summary.userAnswers[symptom.id] ?? 0.0;
              const optionObj = CERTAINTY_OPTIONS.find((o) => o.value === val);
              if (val === 0) return null;

              return (
                <div
                  key={symptom.id}
                  className="p-3.5 rounded-xl bg-[#fdfbf7] border border-[#e8dcd0] text-xs flex justify-between items-center"
                >
                  <div>
                    <span className="font-bold text-[#2c1e1a] block">{symptom.name}</span>
                    <span className="text-[#846056] font-mono text-[11px]">{symptom.code}</span>
                  </div>
                  <span className="font-bold px-2.5 py-1 rounded-lg bg-[#f4ebe1] text-[#b85b3b] border border-[#e8dcd0] text-[11px]">
                    {optionObj ? optionObj.label.split(' ')[0] : val} ({val})
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dedicated Button & Card for Detailed Calculation Page */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e8dcd0] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
          <div className="flex items-center space-x-3 text-[#2c1e1a]">
            <div className="w-12 h-12 rounded-2xl bg-[#f4ebe1] text-[#b85b3b] flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#2c1e1a]">Rincian Perhitungan Certainty Factor (Trace Audit)</h3>
              <p className="text-xs text-[#846056]">
                Lihat perkalian CF Rule ($CF_{'{pakar}'} \times CF_{'{user}'}$) dan iterasi kombinasi sekuensial lengkap di halaman khusus.
              </p>
            </div>
          </div>

          <Link
            href="/detail-perhitungan"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-2xl text-xs font-extrabold text-white skin-gradient-btn shadow-md hover:shadow-lg transition-all shrink-0"
          >
            <span>Lihat Detail Perhitungan CF</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
