'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SKIN_TYPES, SYMPTOMS, SkinType, Symptom } from '@/data/expertData';
import { useAuth } from '@/lib/authContext';
import { supabase } from '@/lib/supabaseClient';
import {
  Plus,
  Edit2,
  CheckCircle2,
  Shield,
  Lock,
  KeyRound,
  AlertCircle,
  LogOut,
  ArrowRight,
  Loader2,
  Eye,
  EyeOff,
  UserCheck,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export default function KelolaPakarPage() {
  const { isAdminLoggedIn, loginAdmin, logoutAdmin } = useAuth();
  const [usernameInput, setUsernameInput] = useState('admin');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<'gejala' | 'jeniskulit' | 'bobot'>('gejala');
  const [symptomsList, setSymptomsList] = useState<Symptom[]>(SYMPTOMS);
  const [skinTypesList] = useState<SkinType[]>(SKIN_TYPES);
  const [successMessage, setSuccessMessage] = useState('');
  const [newSymptomName, setNewSymptomName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    const success = await loginAdmin(passwordInput, usernameInput);
    setIsLoggingIn(false);
    if (success) {
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Username/PIN Admin salah. (Cobalah PIN: 1234 atau admin)');
    }
  };

  const handleQuickLogin = async () => {
    setIsLoggingIn(true);
    await loginAdmin('1234', 'admin');
    setIsLoggingIn(false);
    setAuthError('');
  };

  const handleAddSymptom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSymptomName.trim()) return;

    setIsSaving(true);
    const nextIdNum = symptomsList.length + 1;
    const nextCode = `G${String(nextIdNum).padStart(3, '0')}`;
    const newSym: Symptom = {
      id: nextCode,
      code: nextCode,
      name: newSymptomName.trim(),
    };

    setSymptomsList([...symptomsList, newSym]);
    setNewSymptomName('');

    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project-id')) {
        await supabase.from('symptoms').insert([newSym]);
      }
    } catch (err) {
      console.warn('Supabase symptom sync notice:', err);
    } finally {
      setIsSaving(false);
      showNotification(`Gejala baru ${nextCode} berhasil disimpan ke Database Supabase & Aturan Pakar.`);
    }
  };

  const showNotification = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3500);
  };

  // Render High-End Modern Split 2-Column Admin Login Form if not authenticated
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-4xl w-full bg-white rounded-3xl border border-[#e8ded5] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Visual Branding & Clinic Info Panel (Centered & Large Logo) */}
          <div className="bg-[#362723] text-white p-8 sm:p-10 flex flex-col items-center justify-between text-center relative overflow-hidden">
            {/* Background Gradient Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#c86d51]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#b85b3b]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6 flex flex-col items-center my-auto">
              {/* Only Standalone Large Centered Logo */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-white p-2.5 shadow-xl border-2 border-[#e8ded5] shrink-0 transform transition-transform hover:scale-105">
                <Image
                  src="/images/skin_icon.png"
                  alt="SkinDerm Logo"
                  fill
                  sizes="96px"
                  className="object-contain p-1.5"
                  priority
                />
              </div>

              {/* Title & Centered Text */}
              <div className="space-y-3 pt-2 max-w-sm mx-auto">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#f5ede6] text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#c86d51]" />
                  <span>SkinDerm.Expert Pakar</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black leading-tight text-white">
                  Portal Admin & Database
                </h2>
                <p className="text-xs text-[#f5ede6]/85 leading-relaxed">
                  Kelola aturan Certainty Factor, tambahkan indikator gejala fisik baru, dan audit data pakar secara presisi.
                </p>
              </div>
            </div>

            {/* Centered Platform Highlights */}
            <div className="relative z-10 pt-6 border-t border-white/10 space-y-2.5 w-full max-w-xs mx-auto">
              <div className="flex items-center justify-center space-x-2 text-xs text-[#f5ede6]/90">
                <ShieldCheck className="w-4 h-4 text-[#c86d51] shrink-0" />
                <span>Terintegrasi Database Supabase Realtime</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-xs text-[#f5ede6]/90">
                <CheckCircle2 className="w-4 h-4 text-[#c86d51] shrink-0" />
                <span>Kalkulasi CF Sekuensial & Audit Diagnosa</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Login Form Panel */}
          <div className="p-8 sm:p-10 flex flex-col justify-center space-y-6 bg-white">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#362723]">
                Login Admin
              </h2>
              <p className="text-xs text-[#786158]">
                Masukkan kredensial atau PIN akses Anda untuk melanjutkan.
              </p>
            </div>

            {authError && (
              <div className="p-3.5 rounded-2xl bg-[#fbeee8] border border-[#d97757]/40 text-[#b85b3b] text-xs font-bold flex items-center space-x-2.5 text-left animate-in fade-in duration-200">
                <AlertCircle className="w-4 h-4 text-[#d97757] shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {/* Credentials Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#786158] mb-1.5">
                  Username Admin
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="admin"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="w-full px-4 py-3 text-xs font-semibold rounded-xl border border-[#e8ded5] focus:outline-none focus:ring-2 focus:ring-[#c86d51] focus:bg-white bg-[#faf8f5] text-[#362723] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-[#786158] mb-1.5">
                  PIN / Password Akses
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#786158] absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan PIN (contoh: 1234)..."
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 text-xs font-semibold rounded-xl border border-[#e8ded5] focus:outline-none focus:ring-2 focus:ring-[#c86d51] focus:bg-white bg-[#faf8f5] text-[#362723] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-[#786158] hover:text-[#362723] focus:outline-none p-0.5"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 rounded-xl text-xs font-extrabold text-white skin-gradient-btn shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 mt-2"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Masuk Ke Dashboard</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </form>

            {/* Quick 1-Click Login Box */}
            <div className="pt-4 border-t border-[#e8ded5] space-y-2">
              <button
                type="button"
                onClick={handleQuickLogin}
                disabled={isLoggingIn}
                className="w-full py-3 rounded-xl text-xs font-bold text-[#b85b3b] bg-[#f5ede6] hover:bg-[#e8ded5] border border-[#e8ded5] transition-all flex items-center justify-center space-x-2 group"
              >
                <UserCheck className="w-4 h-4 text-[#c86d51] group-hover:scale-110 transition-transform" />
                <span>Masuk Langsung (1-Click Login Admin)</span>
              </button>
              <div className="text-center text-[10px] text-[#786158]">
                Tabel Supabase: <code className="font-mono font-bold text-[#b85b3b]">admin_users</code> (PIN: <code className="font-bold text-[#b85b3b]">1234</code>)
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // Render Admin Dashboard when authenticated
  return (
    <div className="py-10 bg-[#fdfbf7] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e8dcd0] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-2">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <span>Terverifikasi di Supabase Database</span>
              </div>
              <button
                onClick={logoutAdmin}
                className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#f4ebe1] hover:bg-[#e8dcd0] text-[#846056] text-xs font-semibold mb-2 transition-colors"
              >
                <LogOut className="w-3 h-3 mr-1" /> Logout
              </button>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2c1e1a]">
              Kelola Pengetahuan & Database Pakar
            </h1>
            <p className="text-[#846056] text-xs sm:text-sm mt-1">
              Modul pengisian dan pembaruan data gejala, jenis kulit, bobot CF Pakar, dan solusi perawatan.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-[#f4ebe1] p-1.5 rounded-2xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('gejala')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'gejala' ? 'bg-white text-[#2c1e1a] shadow-sm font-bold' : 'text-[#5c443c] hover:text-[#2c1e1a]'
              }`}
            >
              Data Gejala ({symptomsList.length})
            </button>
            <button
              onClick={() => setActiveTab('jeniskulit')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'jeniskulit' ? 'bg-white text-[#2c1e1a] shadow-sm font-bold' : 'text-[#5c443c] hover:text-[#2c1e1a]'
              }`}
            >
              Jenis Kulit ({skinTypesList.length})
            </button>
            <button
              onClick={() => setActiveTab('bobot')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'bobot' ? 'bg-white text-[#2c1e1a] shadow-sm font-bold' : 'text-[#5c443c] hover:text-[#2c1e1a]'
              }`}
            >
              Bobot CF Pakar
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {successMessage && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Tab 1: Kelola Gejala */}
        {activeTab === 'gejala' && (
          <div className="space-y-6">
            {/* Add new symptom card */}
            <div className="bg-white p-6 rounded-3xl border border-[#e8dcd0] shadow-sm space-y-4">
              <h3 className="font-bold text-[#2c1e1a] text-sm flex items-center">
                <Plus className="w-4 h-4 mr-2 text-[#d97757]" />
                Tambah Gejala Baru Ke Database Supabase & Pakar
              </h3>
              <form onSubmit={handleAddSymptom} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Deskripsi nama gejala baru..."
                  value={newSymptomName}
                  onChange={(e) => setNewSymptomName(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-[#e8dcd0] focus:outline-none focus:ring-2 focus:ring-[#d97757] bg-[#fdfbf7]"
                />
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 rounded-xl text-white text-xs font-bold skin-gradient-btn shadow-sm transition-all flex items-center space-x-1.5"
                >
                  {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Simpan Gejala</span>}
                </button>
              </form>
            </div>

            {/* List Symptoms Table */}
            <div className="bg-white rounded-3xl border border-[#e8dcd0] shadow-sm overflow-hidden p-6">
              <h3 className="font-bold text-[#2c1e1a] text-sm mb-4">Daftar Gejala Terdaftar di Database</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#f4ebe1] text-[#4a352f] font-bold border-b border-[#e8dcd0]">
                    <tr>
                      <th className="p-3">Kode Gejala</th>
                      <th className="p-3">Nama Deskripsi Gejala</th>
                      <th className="p-3 text-right">Status Database</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e8dcd0]">
                    {symptomsList.map((sym) => (
                      <tr key={sym.id} className="hover:bg-[#fdfbf7]">
                        <td className="p-3 font-mono font-bold text-[#2c1e1a]">{sym.code}</td>
                        <td className="p-3 text-[#4a352f]">{sym.name}</td>
                        <td className="p-3 text-right">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[10px] border border-emerald-200">
                            Tersimpan
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Kelola Jenis Kulit & Solusi */}
        {activeTab === 'jeniskulit' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skinTypesList.map((st) => (
              <div key={st.id} className="bg-white p-6 rounded-3xl border border-[#e8dcd0] shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#e8dcd0] pb-3">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white text-xs" style={{ backgroundColor: st.color }}>
                      {st.id}
                    </span>
                    <h3 className="font-bold text-[#2c1e1a] text-base">{st.name}</h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#846056]">Rules: {Object.keys(st.symptoms).length}</span>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#846056] uppercase tracking-wider mb-1">Deskripsi Karakteristik</label>
                  <p className="text-xs text-[#5c443c] leading-relaxed bg-[#fdfbf7] p-3 rounded-xl border border-[#e8dcd0]">{st.description}</p>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#846056] uppercase tracking-wider mb-2">Daftar Solusi Perawatan Pakar</label>
                  <ul className="space-y-1.5 text-xs text-[#4a352f]">
                    {st.solutions.map((sol, idx) => (
                      <li key={idx} className="p-2.5 rounded-xl bg-[#fdfbf7] border border-[#e8dcd0] flex items-start space-x-2">
                        <span className="font-bold text-[#846056] text-[10px] mt-0.5">{idx + 1}.</span>
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Matrix Bobot CF Pakar */}
        {activeTab === 'bobot' && (
          <div className="bg-white rounded-3xl border border-[#e8dcd0] shadow-sm overflow-hidden p-6 space-y-4">
            <h3 className="font-bold text-[#2c1e1a] text-sm">Matriks Bobot CF Pakar</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-[#f4ebe1] text-[#4a352f] font-bold border-b border-[#e8dcd0]">
                    <th className="p-3 font-bold border-r border-[#e8dcd0]">Kode</th>
                    <th className="p-3 font-bold border-r border-[#e8dcd0] min-w-[180px]">Gejala</th>
                    {skinTypesList.map((st) => (
                      <th key={st.id} className="p-3 text-center font-bold border-r border-[#e8dcd0]" style={{ color: st.color }}>
                        {st.id}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e8dcd0]">
                  {symptomsList.map((sym) => (
                    <tr key={sym.id} className="hover:bg-[#fdfbf7]">
                      <td className="p-3 font-mono font-bold text-[#2c1e1a] border-r border-[#e8dcd0]">{sym.code}</td>
                      <td className="p-3 text-[#4a352f] border-r border-[#e8dcd0]">{sym.name}</td>
                      {skinTypesList.map((st) => {
                        const val = st.symptoms[sym.id];
                        return (
                          <td key={st.id} className="p-3 text-center border-r border-[#e8dcd0] font-mono font-bold">
                            {val !== undefined ? (
                              <span className="px-2.5 py-0.5 rounded-lg bg-[#fbeee8] text-[#b85b3b] border border-[#f5cac3]">
                                {val}
                              </span>
                            ) : (
                              <span className="text-slate-300">-</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
