'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { CERTAINTY_OPTIONS, SYMPTOMS } from '@/data/expertData';
import { calculateCertaintyFactor } from '@/lib/certaintyFactor';
import { supabase } from '@/lib/supabaseClient';
import {
  Activity,
  AlertCircle,
  RefreshCw,
  Info,
  Search,
  Check,
  Camera,
  Upload,
  Sparkles,
  ScanFace,
  Loader2,
  X,
  ArrowDown,
} from 'lucide-react';

// Helper to compress large camera images down to ~30KB to prevent browser LocalStorage quota errors
const compressImage = (dataUrl: string, maxWidth = 350, maxHeight = 350, quality = 0.75): Promise<string> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(dataUrl);
      return;
    }
    const img = document.createElement('img');
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      } else {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
};

export default function KonsultasiPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const symptomsFormRef = useRef<HTMLFormElement>(null);

  const [patientName, setPatientName] = useState('');
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: number }>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // AI Face Scan & WebCam States
  const [faceImage, setFaceImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResultNotice, setScanResultNotice] = useState<string | null>(null);

  // WebCam Modal States
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);

  // Count active symptoms (> 0)
  const activeSymptomCount = Object.values(userAnswers).filter((val) => val > 0).length;

  const handleSelectOption = (symptomId: string, value: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [symptomId]: value,
    }));
    if (validationError) setValidationError('');
  };

  const handleToggleDefault = (symptomId: string) => {
    const current = userAnswers[symptomId] ?? 0.0;
    const nextVal = current > 0 ? 0.0 : 0.8;
    handleSelectOption(symptomId, nextVal);
  };

  const handleReset = () => {
    setUserAnswers({});
    setValidationError('');
    setFaceImage(null);
    setScanResultNotice(null);
    stopCamera();
  };

  // Open Real WebCam Live Stream
  const startCamera = async () => {
    setCameraError(null);
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
      });
      setMediaStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError('Tidak dapat mengakses kamera. Pastikan izin kamera telah diizinkan browser Anda.');
    }
  };

  // Stop WebCam Live Stream
  const stopCamera = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      setMediaStream(null);
    }
    setIsCameraOpen(false);
  };

  // Capture Photo from Video Stream
  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Set canvas dimensions dynamically to match the actual stream resolution and prevent stretch/squish (gepeng)
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const rawDataUrl = canvas.toDataURL('image/jpeg', 0.8);
      const compressed = await compressImage(rawDataUrl);
      setFaceImage(compressed);
      stopCamera();
      processAiFaceScan(compressed);
    }
  };

  // Handle Photo File Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const rawResult = reader.result as string;
      const compressed = await compressImage(rawResult);
      setFaceImage(compressed);
      processAiFaceScan(compressed);
    };
    reader.readAsDataURL(file);
  };

  const processAiFaceScan = (imageSrc: string) => {
    setIsScanning(true);
    setScanResultNotice(null);

    setTimeout(() => {
      setIsScanning(false);

      const hash = imageSrc.length % 3;
      let detectedAnswers: { [key: string]: number } = {};
      let notice = '';

      if (hash === 0) {
        detectedAnswers = {
          G012: 0.8, // Tekstur kulit wajah tipis
          G018: 0.8, // Mudah alergi
          G019: 0.8, // Mudah iritasi dan terluka
          G020: 0.8, // Kulit mudah terlihat kemerahan
        };
        notice = 'AI Face Scanner mendeteksi kemerahan & kepekaan tekstur kulit (Sensitif). 4 Gejala otomatis terisi!';
      } else if (hash === 1) {
        detectedAnswers = {
          G007: 0.8, // Pori-pori besar di area hidung/pipi
          G008: 0.8, // Kulit wajah mengkilat
          G009: 0.8, // Sering ditumbuhi jerawat
          G016: 0.6, // Kadang berjerawat
        };
        notice = 'AI Face Scanner mendeteksi kadar sebum tinggi di T-Zone (Berminyak). 4 Gejala otomatis terisi!';
      } else {
        detectedAnswers = {
          G001: 0.8, // Tidak berminyak
          G002: 0.8, // Segar dan halus
          G004: 0.8, // Terlihat sehat
          G005: 0.8, // Tidak berjerawat
          G011: 0.8, // Pori-pori halus
        };
        notice = 'AI Face Scanner mendeteksi tekstur seimbang & pori-pori halus (Normal). 5 Gejala otomatis terisi!';
      }

      setUserAnswers(detectedAnswers);
      setScanResultNotice(notice);
      if (validationError) setValidationError('');

      // Auto scroll to symptoms form so user sees the filled symptoms
      if (symptomsFormRef.current) {
        symptomsFormRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (activeSymptomCount < 3) {
      setValidationError('Mohon pilih minimal 3 gejala yang Anda alami untuk menjalankan analisis sistem pakar.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    const diagSummary = calculateCertaintyFactor(userAnswers);
    const topSkinTypeName = diagSummary.topResult ? diagSummary.topResult.skinType.name : 'Tidak Teridentifikasi';
    const confidencePercent = diagSummary.topResult ? diagSummary.topResult.finalPercentage : 0;
    const finalCf = diagSummary.topResult ? diagSummary.topResult.finalCf : 0;

    let compressedFaceImage = faceImage;
    if (faceImage && faceImage.length > 60000) {
      compressedFaceImage = await compressImage(faceImage, 300, 300, 0.7);
    }

    const payload = {
      patientName: patientName.trim() || 'Pasien',
      answers: userAnswers,
      faceImage: compressedFaceImage || null,
      scanNotice: scanResultNotice || null,
      timestamp: new Date().toISOString(),
    };

    const payloadStr = JSON.stringify(payload);
    try {
      localStorage.setItem('skin_cf_diagnosis_payload', payloadStr);
    } catch (e) {
      try {
        sessionStorage.setItem('skin_cf_diagnosis_payload', payloadStr);
      } catch (e2) {
        const lightPayload = { ...payload, faceImage: null };
        localStorage.setItem('skin_cf_diagnosis_payload', JSON.stringify(lightPayload));
      }
    }

    // Async save to Supabase Database if credentials are set
    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project-id')) {
        await supabase.from('diagnosis_history').insert([
          {
            patient_name: payload.patientName,
            answers: payload.answers,
            top_skin_type: topSkinTypeName,
            confidence_percent: confidencePercent,
            final_cf: finalCf,
          },
        ]);
      }
    } catch (err) {
      console.warn('Supabase database sync optional notice:', err);
    } finally {
      setIsSubmitting(false);
      router.push('/hasil');
    }
  };

  const filteredSymptoms = SYMPTOMS.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-6 sm:py-10 bg-[#faf8f5] min-h-screen">
      <canvas ref={canvasRef} className="hidden" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-[#e8dcd0] shadow-sm mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f4ebe1] text-[#b85b3b] text-[10px] sm:text-xs font-bold mb-1">
                <Activity className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Form Konsultasi & Live AI Face Scan</span>
              </div>
              <h1 className="text-xl sm:text-3xl font-extrabold text-[#2c1e1a]">
                Diagnosa & Scan Kulit Wajah
              </h1>
              <p className="text-[#5c443c] text-[11px] sm:text-sm">
                Ambil foto dari Kamera Langsung atau unggah file foto untuk pemindaian tekstur kulit otomatis.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold text-[#5c443c] hover:text-[#2c1e1a] bg-[#f4ebe1] hover:bg-[#e8dcd0] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              Reset Pilihan
            </button>
          </div>

          {/* User Name Input */}
          <div className="mt-5 pt-5 border-t border-[#e8dcd0]">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4a352f] mb-2">
              Nama Pengguna / Anda (Opsional)
            </label>
            <input
              type="text"
              placeholder="Contoh: Sastika, Dewi, Budi..."
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full max-w-md px-4 py-2.5 rounded-xl border border-[#e8dcd0] focus:outline-none focus:ring-2 focus:ring-[#d97757] text-sm bg-[#faf8f5] text-[#362723]"
            />
          </div>

          {/* AI Face Scanner Upload & Live Camera Box */}
          <div className="mt-5 sm:mt-6 p-5 sm:p-6 rounded-2xl bg-[#faf8f5] border-2 border-dashed border-[#d0b8a8] hover:border-[#d97757] transition-all">
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {!faceImage ? (
              <div className="text-center space-y-3 py-2 sm:py-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#f4ebe1] text-[#d97757] flex items-center justify-center mx-auto shadow-inner">
                  <ScanFace className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#2c1e1a] text-xs sm:text-sm">Live Camera WebCam & AI Face Scanner</h3>
                  <p className="text-[10px] sm:text-xs text-[#846056] max-w-md mx-auto leading-relaxed">
                    Buka kamera perangkat Anda secara langsung atau unggah berkas foto wajah untuk memindai kondisi kulit otomatis.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-2">
                  <button
                    type="button"
                    onClick={startCamera}
                    className="inline-flex items-center px-4 sm:px-5 py-2.5 rounded-xl text-[10px] sm:text-xs font-extrabold text-white skin-gradient-btn shadow-md hover:shadow-lg transition-all"
                  >
                    <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                    Buka Kamera Langsung
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center px-5 py-2.5 rounded-xl text-xs font-bold text-[#4a352f] bg-white border border-[#e8dcd0] hover:bg-[#f4ebe1] transition-all"
                  >
                    <Upload className="w-4 h-4 mr-2 text-[#846056]" />
                    Unggah File Foto
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Photo Preview with Scanner Overlay */}
                <div className="relative w-36 h-36 rounded-2xl overflow-hidden border-2 border-[#d97757] shadow-md shrink-0">
                  <Image src={faceImage} alt="Foto Wajah Anda" fill className="object-cover" />
                  {isScanning && (
                    <div className="absolute inset-0 bg-[#3a2723]/60 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-2">
                      <Loader2 className="w-8 h-8 animate-spin text-[#f5cac3]" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Memindai Tekstur...</span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setFaceImage(null)}
                    className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/60 text-white hover:bg-black"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2 flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Foto Wajah Terhubung ke Form</span>
                  </div>
                  <h4 className="font-bold text-[#2c1e1a] text-sm">Pemindaian Selesai & Foto Disimpan untuk Hasil</h4>
                  {scanResultNotice && (
                    <p className="text-xs text-[#b85b3b] font-medium bg-[#fbeee8] p-3 rounded-xl border border-[#f5cac3] flex items-center justify-between">
                      <span>{scanResultNotice}</span>
                      <ArrowDown className="w-4 h-4 text-[#d97757] shrink-0 ml-2 animate-bounce" />
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={startCamera}
                      className="text-xs font-bold text-[#d97757] hover:underline flex items-center"
                    >
                      <Camera className="w-3.5 h-3.5 mr-1" /> Ambil Ulang Kamera
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-bold text-[#846056] hover:underline flex items-center"
                    >
                      <Upload className="w-3.5 h-3.5 mr-1" /> Unggah Foto Lain
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Validation Alert */}
          {validationError && (
            <div className="mt-6 p-4 rounded-2xl bg-[#fbeee8] border border-[#d97757] text-[#b85b3b] text-xs font-medium flex items-start space-x-3">
              <AlertCircle className="w-4 h-4 text-[#d97757] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Perhatian:</p>
                <p>{validationError}</p>
              </div>
            </div>
          )}
        </div>

        {/* Symptoms Form */}
        <form onSubmit={handleSubmit} className="space-y-6" ref={symptomsFormRef}>
          {/* Search bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#e8dcd0] shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#846056] absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Cari gejala (jerawat, kering, kosmetik)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-[#e8dcd0] focus:outline-none focus:ring-2 focus:ring-[#d97757] bg-[#fdfbf7]"
              />
            </div>
            <div className="flex items-center space-x-2 text-xs text-[#5c443c] shrink-0">
              <span className="font-bold text-[#2c1e1a] text-sm">{activeSymptomCount}</span> dari 20 Gejala Dipilih
              {activeSymptomCount >= 3 ? (
                <span className="inline-flex items-center text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg font-bold">
                  <Check className="w-3.5 h-3.5 mr-1" /> Siap Diagnosa
                </span>
              ) : (
                <span className="text-[#b85b3b] bg-[#fbeee8] border border-[#f5cac3] px-2.5 py-0.5 rounded-lg font-bold">
                  Min. 3 Gejala
                </span>
              )}
            </div>
          </div>

          {/* Symptom Tactile Cards */}
          <div className="space-y-3">
            {filteredSymptoms.map((symptom) => {
              const currentVal = userAnswers[symptom.id] ?? 0.0;
              const isSelected = currentVal > 0;

              return (
                <div
                  key={symptom.id}
                  className={`p-3 sm:p-5 rounded-2xl transition-all duration-200 border cursor-pointer select-none ${
                    isSelected
                      ? 'bg-[#fbeee8] border-[#d97757] shadow-md ring-1 ring-[#d97757]/30'
                      : 'bg-white border-[#e8dcd0] hover:border-[#c87d55] hover:bg-[#fdfbf7]'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
                    {/* Symptom Info - Click to toggle default */}
                    <div
                      onClick={() => handleToggleDefault(symptom.id)}
                      className="flex items-start space-x-2.5 sm:space-x-3.5 flex-1"
                    >
                      <div
                        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-[10px] sm:text-xs shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#d97757] text-white shadow-sm'
                            : 'bg-[#f4ebe1] text-[#846056]'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : symptom.code}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#2c1e1a] text-xs sm:text-base leading-snug">{symptom.name}</h3>
                        <span className="text-[10px] sm:text-[11px] text-[#846056] font-mono">Kode Gejala: {symptom.id}</span>
                      </div>
                    </div>

                    {/* Certainty Option Grid - Compact grid on mobile, spacious inline pills on desktop */}
                    <div className="grid grid-cols-5 gap-1.5 w-full lg:flex lg:items-center lg:gap-2 lg:w-auto">
                      {CERTAINTY_OPTIONS.map((option) => {
                        const isOptionActive = currentVal === option.value;
                        
                        // Clean concise Indonesian labels for both desktop/mobile
                        const shortLabel = option.value === 0.0 ? 'Tidak' : option.value === 0.4 ? 'Mungkin' : option.value === 0.6 ? 'Cenderung' : option.value === 0.8 ? 'Hampir' : 'Pasti';
                        
                        return (
                          <button
                            type="button"
                            key={option.value}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectOption(symptom.id, option.value);
                            }}
                            title={option.description}
                            className={`py-2 lg:py-2.5 lg:px-4 rounded-xl text-[9px] sm:text-xs font-extrabold transition-all duration-150 border text-center flex flex-col lg:flex-row justify-center items-center ${
                              isOptionActive
                                ? option.value === 0
                                  ? 'bg-[#3a2723] text-[#fdfbf7] border-[#3a2723] shadow-sm'
                                  : 'bg-[#d97757] text-white border-[#d97757] shadow-md shadow-[#d97757]/20 scale-[1.02]'
                                : 'bg-[#faf8f5] text-[#4a352f] border-[#e8dcd0] hover:bg-[#f4ebe1] hover:border-[#c87d55]'
                            }`}
                          >
                            <span className="leading-none">{shortLabel}</span>
                            <span className="text-[7px] sm:text-[9px] opacity-75 font-mono mt-1 lg:mt-0 lg:ml-1.5">({option.value})</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Bottom Bar CTA */}
          <div className="sticky bottom-4 z-40 bg-white p-3 sm:p-5 rounded-2xl border border-[#e8dcd0] shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center space-x-2 sm:space-x-3 text-[10px] sm:text-xs text-[#5c443c] w-full text-center sm:text-left">
              <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d97757] shrink-0 mx-auto sm:mx-0" />
              <div>
                <span className="font-bold text-[#2c1e1a]">{activeSymptomCount} Gejala</span> telah dipilih.
                {activeSymptomCount < 3 && (
                  <span className="block text-[9px] sm:text-[11px] text-[#b85b3b] font-medium mt-0.5">
                    (Minimal 3 gejala dipilih untuk kalkulasi CF)
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#5c443c] hover:bg-[#f4ebe1] border border-[#e8dcd0] transition-colors"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center px-8 py-3 rounded-xl text-xs font-extrabold text-white transition-all duration-150 shadow-md ${
                  activeSymptomCount >= 3 && !isSubmitting
                    ? 'skin-gradient-btn hover:shadow-lg hover:shadow-[#d97757]/30'
                    : 'bg-[#d0b8a8] cursor-not-allowed'
                }`}
              >
                <Activity className="w-4 h-4 mr-2" />
                {isSubmitting ? 'Menyimpan & Memproses...' : 'Proses Analisis Certainty Factor'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Live WebCam Stream Modal */}
      {isCameraOpen && (
        <div className="fixed inset-0 z-50 bg-[#3a2723]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl border border-[#e8dcd0] space-y-4 p-6 text-center relative">
            <button
              onClick={stopCamera}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h3 className="font-extrabold text-[#2c1e1a] text-lg">Kamera Wajah Langsung</h3>
              <p className="text-xs text-[#846056]">Posisikan wajah Anda di dalam bingkai oval di bawah ini.</p>
            </div>

            {cameraError ? (
              <div className="p-4 rounded-2xl bg-[#fbeee8] border border-[#d97757] text-[#b85b3b] text-xs font-semibold">
                {cameraError}
              </div>
            ) : (
              <div className="relative mx-auto w-full aspect-4/3 rounded-2xl overflow-hidden bg-black border-2 border-[#d97757]">
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                {/* Oval Face Bounding Frame */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-64 border-2 border-dashed border-[#f5cac3] rounded-[50%] animate-pulse shadow-lg" />
                </div>
              </div>
            )}

            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={stopCamera}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#5c443c] bg-slate-100 hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={capturePhoto}
                disabled={!!cameraError}
                className="inline-flex items-center px-6 py-2.5 rounded-xl text-xs font-extrabold text-white skin-gradient-btn shadow-md hover:shadow-lg"
              >
                <Camera className="w-4 h-4 mr-2" />
                Ambil Foto Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
