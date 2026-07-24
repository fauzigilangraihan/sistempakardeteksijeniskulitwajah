'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { calculateCertaintyFactor, DiagnosisSummary } from '@/lib/certaintyFactor';
import { SYMPTOMS, CERTAINTY_OPTIONS } from '@/data/expertData';
import {
  FileText,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Calculator,
  CheckCircle2,
  Printer,
} from 'lucide-react';

export default function DetailPerhitunganPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<DiagnosisSummary | null>(null);
  const [patientName, setPatientName] = useState('Pasien');
  const [timestamp, setTimestamp] = useState('');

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
      setTimestamp(parsed.timestamp || new Date().toISOString());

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
          <p className="text-[#5c443c] text-sm font-bold">Memuat Rincian Matematis Certainty Factor...</p>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-10 bg-[#fdfbf7] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#e8dcd0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Link
                href="/hasil"
                className="inline-flex items-center text-xs font-bold text-[#b85b3b] hover:underline mb-1"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Kembali ke Hasil Diagnosa
              </Link>
            </div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f4ebe1] text-[#b85b3b] text-xs font-bold">
              <Calculator className="w-3.5 h-3.5" />
              <span>Halaman Audit Perhitungan Algoritma</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2c1e1a]">
              Rincian Perhitungan Certainty Factor
            </h1>
            <p className="text-[#846056] text-xs sm:text-sm">
              Pasien: <span className="font-bold text-[#2c1e1a]">{patientName}</span> | Tanggal:{' '}
              {new Date(timestamp).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}
            </p>
          </div>

          <div className="flex items-center space-x-3 no-print">
            <button
              onClick={handlePrint}
              className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-bold text-[#4a352f] bg-white border border-[#e8dcd0] hover:bg-[#f7ede2] shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4 mr-2 text-[#846056]" />
              Cetak Audit PDF
            </button>
            <Link
              href="/hasil"
              className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-bold text-white skin-gradient-btn shadow-md shadow-[#d97757]/20 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Hasil
            </Link>
          </div>
        </div>

        {/* Mathematical Trace Details per Skin Type */}
        <div className="space-y-6">
          {summary.results.map((res) => (
            <div key={res.skinType.id} className="bg-white p-6 sm:p-8 rounded-3xl border border-[#e8dcd0] shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e8dcd0] pb-4 gap-2">
                <div className="flex items-center space-x-3">
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white text-xs shadow-sm"
                    style={{ backgroundColor: res.skinType.color }}
                  >
                    {res.skinType.id}
                  </span>
                  <div>
                    <h2 className="font-extrabold text-[#2c1e1a] text-lg">{res.skinType.name}</h2>
                    <span className="text-xs text-[#846056]">Rule Kode {res.skinType.id}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#fdfbf7] border border-[#e8dcd0] flex items-center space-x-3 shrink-0">
                  <span className="text-xs font-bold text-[#846056]">Hasil CF Combine:</span>
                  <span className="text-base font-black font-mono" style={{ color: res.skinType.color }}>
                    {res.finalCf} <span className="text-xs">({res.finalPercentage}%)</span>
                  </span>
                </div>
              </div>

              {/* Step 1: CF Rule Table */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#d97757] flex items-center">
                  <span className="w-5 h-5 rounded-full bg-[#fbeee8] text-[#b85b3b] text-[10px] font-black flex items-center justify-center mr-2">1</span>
                  Perkalian CF Pakar x CF User (CF Rule = CF Pakar × CF User)
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-[#e8dcd0]">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#f4ebe1] text-[#4a352f] font-bold border-b border-[#e8dcd0]">
                      <tr>
                        <th className="p-3">Kode Gejala</th>
                        <th className="p-3">Deskripsi Gejala</th>
                        <th className="p-3 text-center">CF Pakar ($CF_{'{pakar}'}$)</th>
                        <th className="p-3 text-center">CF User ($CF_{'{user}'}$)</th>
                        <th className="p-3 text-center bg-[#fbeee8] text-[#b85b3b]">CF Rule</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e8dcd0]">
                      {res.ruleSteps.map((step) => (
                        <tr key={step.symptomId} className="hover:bg-[#fdfbf7]">
                          <td className="p-3 font-mono font-bold text-[#2c1e1a]">{step.symptomId}</td>
                          <td className="p-3 text-[#4a352f]">{step.symptomName}</td>
                          <td className="p-3 text-center font-mono">{step.cfPakar}</td>
                          <td className="p-3 text-center font-mono">{step.cfUser}</td>
                          <td className="p-3 text-center font-mono font-bold bg-[#fbeee8]/50 text-[#b85b3b]">
                            {step.cfRule}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Step 2: CF Combine Sequential Iterations */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#d97757] flex items-center">
                  <span className="w-5 h-5 rounded-full bg-[#fbeee8] text-[#b85b3b] text-[10px] font-black flex items-center justify-center mr-2">2</span>
                  Kombinasi CF Combine Sekuensial ($CF_{'{old}'} + CF_{'{rule}'} \times (1 - CF_{'{old}'})$)
                </h3>
                {res.combinationSteps.length === 0 ? (
                  <p className="text-xs text-[#846056] italic p-4 bg-[#fdfbf7] rounded-2xl border border-[#e8dcd0]">
                    Tidak ada gejala aktif yang bernilai CF Rule &gt; 0 untuk aturan jenis kulit ini. Nilai CF Combine = 0.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {res.combinationSteps.map((comb) => (
                      <div
                        key={comb.stepNumber}
                        className="p-3.5 rounded-2xl bg-[#fdfbf7] border border-[#e8dcd0] font-mono text-xs text-[#2c1e1a] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs"
                      >
                        <div>
                          <span className="font-bold text-[#b85b3b] mr-2">
                            Langkah {comb.stepNumber} [{comb.symptomId}]:
                          </span>
                          <span>{comb.formulaStr}</span>
                        </div>
                        <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200 shrink-0">
                          = {comb.cfNew}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Navigation CTA */}
        <div className="bg-white p-6 rounded-3xl border border-[#e8dcd0] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/hasil"
            className="inline-flex items-center text-xs font-bold text-[#4a352f] hover:text-[#2c1e1a] bg-[#f4ebe1] hover:bg-[#e8dcd0] px-5 py-2.5 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Hasil Diagnosa Utama
          </Link>

          <Link
            href="/konsultasi"
            className="inline-flex items-center text-xs font-extrabold text-white skin-gradient-btn px-6 py-2.5 rounded-xl shadow-md"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Konsultasi Ulang Pasien Baru
          </Link>
        </div>
      </div>
    </div>
  );
}
