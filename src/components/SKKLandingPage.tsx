import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HardHat, 
  Search, 
  Download, 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  GraduationCap, 
  FileText, 
  SlidersHorizontal, 
  Sparkles, 
  ChevronRight, 
  ChevronDown, 
  X, 
  FileCheck2, 
  FolderDown,
  Layers,
  HelpCircle,
  Building,
  Check,
  ZoomIn,
  ShieldCheck
} from 'lucide-react';
import { JABKER_FILES, JABKER_DATA, SIPIL_SUBKLASIFIKASI, type JabkerItem, type JabkerFileOption } from '../data/jabkerData';
import { LegalityWatermarkBackground, InstitutionBadge, GoldenSealBadge } from './LegalityBadges';

export function SKKLandingPage() {
  // State for selected file
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedJenjang, setSelectedJenjang] = useState<number | 'all'>('all');
  const [selectedSubklasifikasi, setSelectedSubklasifikasi] = useState<string>('all');
  const [selectedDetailItem, setSelectedDetailItem] = useState<JabkerItem | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isBannerModalOpen, setIsBannerModalOpen] = useState<boolean>(false);
  const itemsPerPage = 12;

  const detailSectionRef = useRef<HTMLDivElement>(null);

  // Active file object
  const activeFile = useMemo(() => {
    if (!selectedFileId) return null;
    return JABKER_FILES.find(f => f.id === selectedFileId) || null;
  }, [selectedFileId]);

  // Filtered jabatan kerja inside the selected file
  const filteredItems = useMemo(() => {
    if (!selectedFileId) return [];

    return JABKER_DATA.filter((item) => {
      // Must match selected file classification
      if (item.classification !== selectedFileId) {
        return false;
      }
      // Subklasifikasi filter (for Sipil)
      if (selectedFileId === 'sipil' && selectedSubklasifikasi !== 'all') {
        if (item.subklasifikasi !== selectedSubklasifikasi) {
          return false;
        }
      }
      // Jenjang filter
      if (selectedJenjang !== 'all' && item.jenjang !== selectedJenjang) {
        return false;
      }
      // Search keyword filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchEdu = item.education.toLowerCase().includes(q);
        const matchSub = item.subklasifikasi ? item.subklasifikasi.toLowerCase().includes(q) : false;
        const matchJenjang = `jenjang ${item.jenjang}`.includes(q);
        return matchTitle || matchEdu || matchSub || matchJenjang;
      }
      return true;
    });
  }, [selectedFileId, selectedSubklasifikasi, selectedJenjang, searchQuery]);

  // Pagination logic
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(start, start + itemsPerPage);
  }, [filteredItems, currentPage]);

  const handleSelectFile = (fileId: string) => {
    if (selectedFileId === fileId) {
      detailSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setSelectedFileId(fileId);
      setSearchQuery('');
      setSelectedJenjang('all');
      setSelectedSubklasifikasi('all');
      setCurrentPage(1);
      setTimeout(() => {
        detailSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleCloseDetail = () => {
    setSelectedFileId(null);
    setSearchQuery('');
    setSelectedJenjang('all');
    setSelectedSubklasifikasi('all');
    setCurrentPage(1);
  };

  const jenjangBadgeStyles = (j: number) => {
    switch (j) {
      case 9:
        return 'bg-purple-950/80 text-purple-300 border-purple-600/50';
      case 8:
        return 'bg-blue-950/80 text-blue-300 border-blue-500/50';
      case 7:
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50';
      case 6:
        return 'bg-amber-950/80 text-amber-300 border-amber-500/50';
      case 5:
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50';
      case 4:
      case 3:
      case 2:
      case 1:
        return 'bg-teal-950/80 text-teal-300 border-teal-500/50';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="w-full bg-slate-950 text-slate-100 min-h-screen relative overflow-hidden font-sans">
      {/* Background Watermark Legalitas */}
      <LegalityWatermarkBackground />

      {/* Hero Section */}
      <section className="relative z-10 pt-36 sm:pt-40 md:pt-44 pb-14 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* Hero Left Content */}
          <div className="flex-1 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-950/80 border border-blue-600/50 text-[#f5c518] text-xs font-bold uppercase tracking-wider w-fit shadow-lg">
              <HardHat className="w-4 h-4 text-[#f5c518]" />
              <span>Sertifikasi Resmi LPJK PUPR & BNSP RI</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
              SKK Konstruksi <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5c518] via-amber-300 to-yellow-500">
                7 Pilihan Berkas JABKER
              </span>
            </h1>

            <div className="w-24 h-1.5 bg-[#f5c518] rounded-full"></div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Unduh langsung berkas resmi <strong>JABKER Running LPJK Kementerian PUPR</strong> atau klik salah satu berkas di bawah untuk menelusuri <strong>540+ rincian jabatan kerja</strong> dengan ejaan terverifikasi resmi, kualifikasi pendidikan, dan jenjang keahliannya.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-[#0a1945]/70 border border-blue-800/60 shadow-md flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-[#f5c518]">7 Berkas</span>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-300 mt-1">File Resmi Siap Unduh</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0a1945]/70 border border-blue-800/60 shadow-md flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-emerald-400">270+ Sipil</span>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-300 mt-1">Jabker Resmi Excel</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0a1945]/70 border border-blue-800/60 shadow-md flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-blue-400">Jenjang 1 - 9</span>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-300 mt-1">Operator s/d Utama</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0a1945]/70 border border-blue-800/60 shadow-md flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-cyan-400">100%</span>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-300 mt-1">Sah SIKI PUPR</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#pilihan-berkas-skk"
                className="bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-base px-8 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
              >
                Pilih & Unduh 7 Berkas SKK
                <FolderDown className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20ingin%20konsultasi%20pengurusan%20SKK%20Konstruksi%20LPJK%20PUPR"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-base px-8 py-4 rounded-full border border-blue-500/40 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
              >
                Konsultasi via WhatsApp
                <ArrowRight className="w-4 h-4 text-[#f5c518]" />
              </a>
            </div>
          </div>

          {/* Hero Right Visual: Official SKK Banner with Interactive Zoom */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg mx-auto">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/40 bg-gradient-to-br from-slate-900 via-[#0a1945] to-blue-950 p-3 sm:p-4 group">
              {/* Subtle ambient glow behind banner */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/30 via-[#f5c518]/25 to-emerald-500/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition duration-500 -z-10" />

              {/* Main Banner Image Container */}
              <div 
                onClick={() => setIsBannerModalOpen(true)}
                className="relative rounded-2xl overflow-hidden bg-slate-950 border border-blue-400/40 cursor-pointer shadow-xl"
              >
                <img
                  src="/Banner SKK.jpeg"
                  alt="Banner Resmi SKK Konstruksi LPJK PUPR - PT. Kasih Izin Indonesia"
                  className="w-full h-auto object-contain block transform group-hover:scale-[1.02] transition-transform duration-500 filter brightness-105 contrast-105"
                />

                {/* Hover overlay with Zoom prompt */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="bg-[#0d2258]/95 border border-[#f5c518] text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center gap-2 shadow-2xl">
                    <ZoomIn className="w-4 h-4 text-[#f5c518]" />
                    <span>Klik untuk Perbesar Brosur SKK</span>
                  </div>
                </div>

                {/* Badge Header Pill on Banner */}
                <div className="absolute top-3 left-3 bg-[#0d2258]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-blue-400/50 text-white shadow-lg flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#f5c518]" />
                  <span className="text-[10px] sm:text-xs font-bold text-[#f5c518]">Brosur Resmi Kasih Izin</span>
                </div>
              </div>

              {/* Floating Badges */}
              <InstitutionBadge
                institution="LPJK PUPR & BNSP"
                title="Sertifikasi SKK Sah RI"
                code="Jenjang 1 - 9 Terakreditasi"
                theme="gold"
                icon="building"
                position="top-right"
                className="animate-float-gentle"
              />
              <GoldenSealBadge
                title="8 BIDANG UTAMA"
                subtitle="Sipil, Arsitektur, K3, dll."
                position="bottom-left"
                className="hidden sm:flex"
              />
            </div>
            
            {/* Quick Caption under Hero Banner */}
            <div className="flex items-center justify-between text-xs text-slate-300 px-3 mt-3">
              <span className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Jenjang 1 s/d 9 Lengkap</span>
              </span>
              <button
                type="button"
                onClick={() => setIsBannerModalOpen(true)}
                className="text-[#f5c518] hover:underline font-semibold flex items-center gap-1"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                Perbesar Brosur HD
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Spotlight Showcase: Brosur Resmi SKK Konstruksi */}
      <section className="relative z-10 py-10 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#0c2054] via-[#0a1945] to-slate-900 border border-blue-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Banner preview card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div 
                onClick={() => setIsBannerModalOpen(true)}
                className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-blue-400/40 bg-slate-950 cursor-pointer group max-w-sm"
              >
                <img 
                  src="/Banner SKK.jpeg" 
                  alt="Brosur Lengkap Jasa Pembuatan SKK Konstruksi" 
                  className="w-full h-auto object-contain block group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <span className="bg-[#f5c518] text-slate-950 font-bold text-xs px-4 py-2 rounded-full flex items-center gap-2 shadow-xl">
                    <ZoomIn className="w-4 h-4" /> Klik untuk Memperbesar
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 text-center mt-3">
                Brosur Resmi Kasih Izin • Jasa Pembuatan SKK Konstruksi
              </p>
            </div>

            {/* Right: Key information matching the poster */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/60 border border-blue-500/40 text-[#f5c518] text-xs font-bold uppercase tracking-wider w-fit">
                <Award className="w-4 h-4" />
                <span>Rangkuman Brosur Resmi SKK</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Jasa Pembuatan Sertifikasi Kompetensi Kerja (SKK) Konstruksi
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Solusi lengkap legalitas tenaga ahli & terampil konstruksi untuk prasyarat SBU, tender LPSE, dan sertifikasi badan usaha LPJK Kementerian PUPR & BNSP RI.
              </p>

              {/* 9 Jenjang Grid */}
              <div className="bg-slate-950/70 rounded-2xl p-4 sm:p-5 border border-blue-800/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#f5c518] uppercase tracking-wider flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#f5c518]" />
                    9 Tingkatan Jenjang Keahlian (KKNI)
                  </span>
                  <span className="text-[11px] text-slate-400">Jenjang 1 s/d 9</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((j) => (
                    <div 
                      key={j} 
                      className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all ${
                        j >= 7 
                          ? 'bg-amber-500/20 border-amber-500/50 text-[#f5c518]' 
                          : j >= 4 
                          ? 'bg-blue-900/50 border-blue-600/50 text-blue-200' 
                          : 'bg-emerald-900/40 border-emerald-600/50 text-emerald-200'
                      }`}
                    >
                      <span className="text-base font-black">{j}</span>
                      <span className="text-[9px] font-semibold opacity-80 uppercase">
                        {j >= 7 ? 'Ahli' : j >= 4 ? 'Teknisi' : 'Operator'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8 Bidang Sesuai Brosur */}
              <div>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
                  8 Bidang Kompetensi Tersedia:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    'Bidang Sipil',
                    'Bidang Arsitektur',
                    'Bidang Mekanikal',
                    'Bidang Tata Lingkungan',
                    'Bidang Manajemen',
                    'Bidang Arsitektur Lanskap',
                    'Iluminasi & Desain Interior',
                    'Bidang Rekayasa Teknik'
                  ].map((bidang, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-blue-950/60 border border-blue-900/60 flex items-center gap-2 text-slate-200">
                      <Check className="w-3.5 h-3.5 text-[#f5c518] shrink-0" />
                      <span className="font-medium text-[11px] sm:text-xs leading-tight">{bidang}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20tertarik%20dengan%20Jasa%20Pembuatan%20SKK%20Konstruksi%20sesuai%20Brosur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-sm px-6 py-3 rounded-full shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                >
                  Konsultasi SKK via WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsBannerModalOpen(true)}
                  className="bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-sm px-6 py-3 rounded-full border border-blue-500/40 shadow-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
                >
                  <ZoomIn className="w-4 h-4 text-[#f5c518]" />
                  Lihat Brosur HD
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Pilihan Berkas SKK Konstruksi Section (MAIN USER FOCUS) */}
      <section className="relative z-10 py-16 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto" id="pilihan-berkas-skk">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950 border border-blue-700/50 text-[#f5c518] text-xs font-bold uppercase tracking-wider mb-3">
            <FolderDown className="w-4 h-4 text-[#f5c518]" />
            <span>Pilihan Berkas Resmi SKK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            7 Pilihan Berkas JABKER SKK Konstruksi
          </h2>
          <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-4 mb-4"></div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Berikut adalah <strong>7 berkas resmi SKK Konstruksi</strong> yang telah kami integrasikan. Anda dapat langsung mengunduh berkas PDF aslinya, atau <strong>klik berkas</strong> untuk melihat seluruh daftar jabatan kerja yang ada di dalamnya.
          </p>
        </div>

        {/* 7 File Choice Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {JABKER_FILES.map((file, index) => {
            const isSelected = selectedFileId === file.id;

            return (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`group rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between text-left relative overflow-hidden ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#0c2360] via-[#0a1945] to-blue-950 border-[#f5c518] shadow-[0_0_30px_rgba(245,197,24,0.25)] ring-2 ring-[#f5c518]/50'
                    : 'bg-[#0a1945]/70 border-blue-900/60 hover:border-[#f5c518]/60 hover:bg-[#0c2054] shadow-xl'
                }`}
              >
                {/* Active Indicator Strip */}
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-[#f5c518] to-yellow-500" />
                )}

                {/* Top Badge & File Metadata */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-950/80 border border-blue-700/60 text-[#f5c518] uppercase tracking-wider flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#f5c518]" />
                      {file.id === 'sipil' ? '270+ Jabatan Kerja Running' : `${file.itemCount} Jabatan Kerja`}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-900/90 text-slate-300 border border-slate-700">
                      {file.fileSize}
                    </span>
                  </div>

                  {/* Primary File Title as uploaded by user */}
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#f5c518] transition-colors leading-tight mb-2">
                    {file.title}
                  </h3>

                  {/* Original Uploaded Filename Tag */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800 text-[11px] font-mono text-slate-400 mb-4 truncate max-w-full">
                    <FileText className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span className="truncate">{file.officialUploadedName}</span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {file.description}
                  </p>

                  {/* Key Scope Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {file.keyScopes.map((scope, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-blue-950/50 text-blue-200 border border-blue-800/40"
                      >
                        {scope}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons: 1. Download PDF, 2. Open Jabker List */}
                <div className="flex flex-col gap-2.5 pt-4 border-t border-blue-900/60">
                  {/* Button 1: Download Berkas PDF */}
                  <a
                    href={file.pdfUrl}
                    download={file.downloadFileName}
                    className="w-full bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh Berkas PDF ({file.fileSize})</span>
                  </a>

                  {/* Button 2: Lihat / Buka Jabatan Kerja */}
                  <button
                    onClick={() => handleSelectFile(file.id)}
                    className={`w-full font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl border transition-all flex items-center justify-center gap-2 ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-400 shadow-lg'
                        : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border-slate-700 hover:border-blue-400/50'
                    }`}
                  >
                    <span>{isSelected ? 'Sedang Ditampilkan Dibawah' : `Buka ${file.id === 'sipil' ? '270+' : file.itemCount} Jabatan Kerja`}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Info Banner Prompt when No File is Clicked */}
        {!selectedFileId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 p-6 rounded-3xl bg-blue-950/40 border border-blue-800/50 text-center max-w-2xl mx-auto flex flex-col items-center gap-2 shadow-lg"
          >
            <div className="w-10 h-10 rounded-full bg-blue-900/60 border border-blue-600/50 flex items-center justify-center text-[#f5c518]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white">Ingin melihat rincian jabatan kerja?</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Klik tombol <strong>"Buka Jabatan Kerja"</strong> pada salah satu dari 7 kartu berkas di atas untuk menelusuri nama jabatan, kualifikasi pendidikan, dan jenjangnya secara interaktif.
            </p>
          </motion.div>
        )}
      </section>

      {/* Detail Section: Expanded Jabatan Kerja List for Selected File */}
      <div ref={detailSectionRef}>
        <AnimatePresence>
          {activeFile && (
            <motion.section
              key={activeFile.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 py-12 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto"
              id="detail-jabker"
            >
              {/* Active File Header Banner */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950 via-[#0a1945] to-blue-900 border-2 border-[#f5c518]/70 shadow-2xl mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#f5c518] text-slate-950">
                      Berkas Aktif
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      {activeFile.id === 'sipil' ? '270+ Jabatan Kerja Terverifikasi Excel' : `${activeFile.itemCount} Jabatan Kerja Terdaftar`}
                    </span>
                    <span className="text-xs font-mono text-slate-300 bg-slate-950/60 px-3 py-1 rounded-full border border-slate-800">
                      {activeFile.officialUploadedName}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                    {activeFile.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
                    {activeFile.description}
                  </p>
                </div>

                {/* Right Header Actions */}
                <div className="flex items-center gap-3 shrink-0 flex-wrap">
                  <a
                    href={activeFile.pdfUrl}
                    download={activeFile.downloadFileName}
                    className="inline-flex items-center gap-2 bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-lg hover:scale-105 active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    Unduh File PDF Ini
                  </a>

                  <button
                    onClick={handleCloseDetail}
                    className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl border border-slate-700 transition-all"
                  >
                    <X className="w-4 h-4" />
                    Tutup Rincian
                  </button>
                </div>
              </div>

              {/* Multi-Dimensional Filter Bar */}
              <div className="bg-[#0a1945]/80 backdrop-blur-md p-4 sm:p-6 rounded-3xl border border-blue-900/70 shadow-2xl mb-8 flex flex-col gap-4">
                
                {/* Search Row */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                      placeholder={`Cari nama jabatan di ${activeFile.shortName} (mis: Gedung, Ahli, Jembatan, Geodesi, Pengawas)...`}
                      className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-slate-950/90 border border-slate-700/80 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#f5c518] transition-colors"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Jenjang Filter Chips */}
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mr-1">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#f5c518]" />
                      Filter Jenjang:
                    </span>
                    {[
                      { val: 'all', label: 'Semua' },
                      { val: 9, label: 'J9 (Utama)' },
                      { val: 8, label: 'J8 (Madya)' },
                      { val: 7, label: 'J7 (Muda)' },
                      { val: 6, label: 'J6 (Teknisi)' }
                    ].map((btn) => (
                      <button
                        key={String(btn.val)}
                        onClick={() => {
                          setSelectedJenjang(btn.val as number | 'all');
                          setCurrentPage(1);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          selectedJenjang === btn.val
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 border border-slate-800'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subklasifikasi Filter Row (Special for JABKER RUNNING SIPIL) */}
                {activeFile.id === 'sipil' && (
                  <div className="pt-3 border-t border-blue-900/50 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#f5c518] shrink-0">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Subklasifikasi Sipil:</span>
                    </div>

                    {/* Scrollable Subklasifikasi Chips */}
                    <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 pr-1 custom-scrollbar">
                      <button
                        onClick={() => {
                          setSelectedSubklasifikasi('all');
                          setCurrentPage(1);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          selectedSubklasifikasi === 'all'
                            ? 'bg-[#f5c518] text-slate-950 shadow-md'
                            : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                        }`}
                      >
                        Semua Subklasifikasi (270)
                      </button>

                      {SIPIL_SUBKLASIFIKASI.map((sk) => (
                        <button
                          key={sk.name}
                          onClick={() => {
                            setSelectedSubklasifikasi(sk.name);
                            setCurrentPage(1);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                            selectedSubklasifikasi === sk.name
                              ? 'bg-blue-600 text-white shadow-md font-bold'
                              : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                          }`}
                        >
                          <span>{sk.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                            selectedSubklasifikasi === sk.name ? 'bg-blue-800 text-blue-100' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {sk.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Results Counter */}
              <div className="flex items-center justify-between text-xs text-slate-400 mb-6 px-1">
                <span>
                  Menampilkan <strong className="text-white">{paginatedItems.length}</strong> dari <strong className="text-[#f5c518]">{filteredItems.length}</strong> Jabatan Kerja di <strong>{activeFile.title}</strong>
                  {selectedSubklasifikasi !== 'all' && (
                    <span className="text-blue-300 font-semibold ml-1">
                      (Subklasifikasi: {selectedSubklasifikasi})
                    </span>
                  )}
                </span>
                {searchQuery && (
                  <span>
                    Hasil pencarian: <span className="text-[#f5c518]">"{searchQuery}"</span>
                  </span>
                )}
              </div>

              {/* Detailed Cards Grid */}
              {paginatedItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="group p-6 rounded-3xl bg-[#0a1945]/70 border border-blue-900/60 shadow-xl hover:shadow-2xl hover:border-[#f5c518]/60 transition-all duration-300 flex flex-col justify-between text-left relative overflow-hidden"
                    >
                      <div>
                        {/* Top Card Bar */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-[#f5c518] bg-[#f5c518]/10 px-2.5 py-1 rounded-full border border-[#f5c518]/30">
                              {item.categoryName}
                            </span>
                            {item.subklasifikasi && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-900/40 text-blue-200 border border-blue-700/50">
                                {item.subklasifikasi}
                              </span>
                            )}
                          </div>

                          <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full border ${jenjangBadgeStyles(item.jenjang)}`}>
                            {item.jenjangLabel}
                          </span>
                        </div>

                        {/* Title with exact official spelling */}
                        <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#f5c518] transition-colors line-clamp-2 leading-snug mb-3">
                          {item.title}
                        </h4>

                        {/* Status Indicator */}
                        <div className="flex items-center gap-2 text-xs text-emerald-400 mb-4 bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-800/40 w-fit">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                          <span className="font-semibold">Running di TUK (Resmi LPJK)</span>
                        </div>

                        {/* Education Requirements Box (Compact with Detail Trigger) */}
                        <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-xs flex flex-col gap-1.5 mb-5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-slate-300 font-semibold">
                              <GraduationCap className="w-4 h-4 text-[#f5c518] shrink-0" />
                              <span>Ketentuan Pendidikan:</span>
                            </div>
                            <button
                              onClick={() => setSelectedDetailItem(item)}
                              className="text-[11px] font-bold text-[#f5c518] hover:underline"
                            >
                              Lihat Rincian
                            </button>
                          </div>
                          <p className="text-slate-300 text-[11px] leading-relaxed line-clamp-2">
                            {item.education}
                          </p>
                        </div>
                      </div>

                      {/* Card Action Buttons */}
                      <div className="flex flex-col gap-2.5 pt-2 border-t border-blue-900/60">
                        {/* Detail Modal Button */}
                        <button
                          onClick={() => setSelectedDetailItem(item)}
                          className="w-full text-center bg-blue-950/80 hover:bg-blue-900 text-blue-200 hover:text-white font-bold text-xs py-2.5 px-4 rounded-xl border border-blue-700/60 transition-all flex items-center justify-center gap-1.5"
                        >
                          <HelpCircle className="w-3.5 h-3.5 text-[#f5c518]" />
                          <span>Lihat Kualifikasi Lengkap</span>
                        </button>

                        <a
                          href={`https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20ingin%20konsultasi%20pengurusan%20SKK%20Konstruksi%20untuk%20jabatan%20kerja:%20*${encodeURIComponent(item.title)}*%20(${encodeURIComponent(item.jenjangLabel)})`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                        >
                          Konsultasi via WhatsApp
                          <ArrowRight className="w-4 h-4" />
                        </a>

                        <a
                          href={item.pdfUrl}
                          download={item.pdfFileName}
                          className="w-full text-center bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs py-2 px-4 rounded-xl border border-slate-700 hover:border-blue-400/50 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5 text-blue-300" />
                          Unduh Berkas Asli (.PDF)
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center rounded-3xl bg-slate-900/80 border border-slate-800 max-w-lg mx-auto">
                  <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">Tidak ada jabatan kerja yang cocok</h4>
                  <p className="text-sm text-slate-400 mb-6">
                    Coba gunakan kata kunci lain, pilih subklasifikasi lain, atau sesuaikan filter jenjang.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedSubklasifikasi('all');
                      setSelectedJenjang('all');
                      setSearchQuery('');
                    }}
                    className="px-6 py-3 bg-[#f5c518] text-slate-950 font-bold rounded-full text-sm shadow-md"
                  >
                    Reset Semua Filter
                  </button>
                </div>
              )}

              {/* Pagination Bar */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12 flex-wrap">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm font-semibold text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800"
                  >
                    Sebelumnya
                  </button>

                  {Array.from({ length: Math.min(totalPages, 7) }, (_, idx) => {
                    let pageNum: number;
                    if (totalPages <= 7) {
                      pageNum = idx + 1;
                    } else if (currentPage <= 4) {
                      pageNum = idx + 1;
                    } else if (currentPage >= totalPages - 3) {
                      pageNum = totalPages - 6 + idx;
                    } else {
                      pageNum = currentPage - 3 + idx;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                          currentPage === pageNum
                            ? 'bg-[#f5c518] text-slate-950 shadow-lg'
                            : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm font-semibold text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800"
                  >
                    Selanjutnya
                  </button>
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* Modal Detail Kualifikasi & Asesmen (User Selected "Tampilkan ringkas dengan tombol lihat rincian lengkap kualifikasi") */}
      <AnimatePresence>
        {selectedDetailItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-gradient-to-br from-slate-900 via-[#0a1945] to-blue-950 border-2 border-[#f5c518]/60 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDetailItem(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Tutup Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Badges */}
              <div className="flex items-center gap-2 flex-wrap mb-3 pr-10">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#f5c518] text-slate-950 uppercase tracking-wider">
                  Klasifikasi {selectedDetailItem.categoryName}
                </span>
                {selectedDetailItem.subklasifikasi && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-900/60 text-blue-200 border border-blue-600/50">
                    Subklasifikasi: {selectedDetailItem.subklasifikasi}
                  </span>
                )}
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${jenjangBadgeStyles(selectedDetailItem.jenjang)}`}>
                  {selectedDetailItem.jenjangLabel}
                </span>
              </div>

              {/* Modal Title */}
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-2">
                {selectedDetailItem.title}
              </h3>

              <div className="w-16 h-1 bg-[#f5c518] rounded-full mb-6"></div>

              {/* Section 1: Ketentuan Program Studi / Jurusan Pendidikan */}
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#f5c518] mb-2">
                    <GraduationCap className="w-5 h-5 text-[#f5c518]" />
                    <span>Ketentuan Lengkap Program Studi / Jurusan Pendidikan:</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed font-medium">
                    {selectedDetailItem.education}
                  </p>
                </div>

                {/* Section 2: Metode Sertifikasi & Jenis TUK */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-400 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>Metode Sertifikasi & Tempat Uji Kompetensi (TUK):</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {selectedDetailItem.metode || 'Running (OBSERVASI / PORTOFOLIO), Running, Mandiri / Sewaktu'}
                  </p>
                  <p className="text-xs text-slate-400 mt-2">
                    *Tercatat resmi dalam Keputusan LPJK Kementerian PUPR & terakreditasi Badan Nasional Sertifikasi Profesi (BNSP).
                  </p>
                </div>
              </div>

              {/* Action Buttons in Modal */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-blue-900/60">
                <a
                  href={`https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20ingin%20konsultasi%20pengurusan%20SKK%20Konstruksi%20untuk%20jabatan%20kerja:%20*${encodeURIComponent(selectedDetailItem.title)}*%20(${encodeURIComponent(selectedDetailItem.jenjangLabel)})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-sm py-3.5 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  Konsultasi via WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={selectedDetailItem.pdfUrl}
                  download={selectedDetailItem.pdfFileName}
                  className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm py-3.5 px-6 rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-blue-300" />
                  Unduh Berkas PDF
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Official Banner SKK */}
      <AnimatePresence>
        {isBannerModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-2xl w-full bg-slate-950 border border-blue-500/40 rounded-3xl p-3 sm:p-5 shadow-2xl max-h-[94vh] flex flex-col text-left"
            >
              <div className="flex items-center justify-between pb-3 px-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#f5c518]" />
                  <span className="font-bold text-white text-sm sm:text-base">
                    Brosur Resmi SKK Konstruksi - PT. Kasih Izin Indonesia
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBannerModalOpen(false)}
                  className="p-1.5 rounded-full bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Tutup Brosur"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-2 my-2 custom-scrollbar flex items-center justify-center">
                <img
                  src="/Banner SKK.jpeg"
                  alt="Brosur SKK Konstruksi Kasih Izin"
                  className="w-full h-auto max-h-[75vh] object-contain rounded-2xl shadow-xl border border-blue-900/50"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 px-2 border-t border-slate-800">
                <span className="text-xs text-slate-400">
                  LPJK PUPR & BNSP RI • Buahbatu, Bandung
                </span>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href="/Banner SKK.jpeg"
                    download="Banner_SKK_Kasih_Izin.jpeg"
                    className="flex-1 sm:flex-none px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-semibold border border-slate-700 flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Unduh Brosur
                  </a>
                  <a
                    href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20tertarik%20dengan%20Jasa%20Pembuatan%20SKK%20Konstruksi%20sesuai%20Brosur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-5 py-2 bg-[#f5c518] hover:bg-[#eab308] text-slate-950 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    Konsultasi Sekarang
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Alur Pengurusan SKK Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto">
        <div className="bg-[#0a1945]/70 p-8 sm:p-12 rounded-3xl border border-blue-900/60 shadow-2xl backdrop-blur-sm">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518]">PROSES MUDAH & CEPAT</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              4 Langkah Praktis Pengurusan SKK Bersama Kasih Izin
            </h2>
            <div className="w-16 h-1 bg-[#f5c518] rounded-full mx-auto mt-4 mb-4"></div>
            <p className="text-slate-300 text-sm sm:text-base">
              Tim konsultan kami mendampingi dari penyesuaian kualifikasi ijazah hingga sertifikat terbit di database SIKI LPJK Kementerian PUPR.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Pemilihan Berkas Jabker",
                desc: "Pilih salah satu dari 7 berkas JABKER sesuai rumpun pendidikan (SMK/D3/S1) dan pengalaman proyek Anda."
              },
              {
                step: "02",
                title: "Verifikasi Berkas & Portofolio",
                desc: "Penyusunan berkas administrasi, KTP, NPWP, ijazah, transkrip, surat referensi kerja, dan portofolio proyek konstruksi."
              },
              {
                step: "03",
                title: "Uji Asesmen Kompetensi (TUK)",
                desc: "Pelaksanaan asesmen melalui metode observasi portofolio atau wawancara uji kompetensi secara Daring maupun Luring."
              },
              {
                step: "04",
                title: "Penerbitan SKK Resmi LPJK",
                desc: "Sertifikat resmi berbarcode BNSP dan LPJK terbit dan tercatat sah di database nasional SIKI Kementerian PUPR."
              }
            ].map((st, i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-colors flex flex-col justify-between text-left">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-700/60 text-[#f5c518] font-black text-xl flex items-center justify-center mb-4">
                    {st.step}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{st.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 py-16 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518]">TANYA JAWAB</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Pertanyaan Umum Seputar SKK Konstruksi
          </h2>
          <div className="w-16 h-1 bg-[#f5c518] rounded-full mx-auto mt-4"></div>
        </div>

        <div className="space-y-4 text-left">
          {[
            {
              q: "Apa perbedaan antara SKA/SKT lama dengan SKK Konstruksi sekarang?",
              a: "Berdasarkan UU No. 2 Tahun 2017 tentang Jasa Konstruksi dan PP No. 14 Tahun 2021, sertifikat keahlian kerja (SKA) dan keterampilan (SKT) telah digantikan oleh Sertifikat Kompetensi Kerja (SKK) Konstruksi yang mengacu pada 9 jenjang Kerangka Kualifikasi Nasional Indonesia (KKNI)."
            },
            {
              q: "Apakah seluruh 7 berkas JABKER ini diakui secara nasional?",
              a: "Ya, ke-7 berkas JABKER (Running) ini bersumber langsung dari Surat Edaran dan Keputusan Ketua Lembaga Pengembangan Jasa Konstruksi (LPJK) Kementerian PUPR RI dan terintegrasi dengan Badan Nasional Sertifikasi Profesi (BNSP)."
            },
            {
              q: "Berapa lama masa berlaku SKK Konstruksi?",
              a: "SKK Konstruksi berlaku selama 5 (lima) tahun sejak tanggal diterbitkan, dan dapat diperpanjang kembali melalui proses Penilaian Keprofesian Berkelanjutan (PKB) atau uji kompetensi ulang."
            },
            {
              q: "Mengapa perusahaan kontraktor wajib memiliki tenaga kerja ber-SKK?",
              a: "SKK merupakan syarat mutlak bagi tenaga ahli penanggung jawab teknis (PJT) dan penanggung jawab klasifikasi (PJK) dalam pengurusan Sertifikat Badan Usaha (SBU) Konstruksi dan pemenuhan syarat tender LPSE proyek pemerintah maupun swasta."
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#0a1945]/70 border border-blue-900/60 overflow-hidden shadow-md transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-white text-base hover:text-[#f5c518] transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#f5c518] shrink-0 transition-transform duration-200 ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 sm:px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-blue-950 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="relative z-10 py-16 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto text-center">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-blue-950 via-[#0a1945] to-blue-900 border border-blue-700/60 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center gap-6">
            <span className="px-4 py-1.5 rounded-full bg-[#f5c518]/20 border border-[#f5c518]/50 text-[#f5c518] text-xs font-bold uppercase tracking-wider">
              Konsultasi Gratis Bersama Ahli Perizinan
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight max-w-2xl">
              Bingung Menentukan Jabker atau Jenjang SKK yang Tepat?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
              Kirimkan CV dan ijazah Anda kepada konsultan Kasih Izin. Kami akan memetakan kesesuaian jabatan kerja dan jenjang kompetensi Anda secara gratis.
            </p>

            <a
              href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20ingin%20konsultasi%20pemetaan%20SKK%20Konstruksi%20berdasarkan%20ijazah%20dan%20pengalaman%20saya"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-base sm:text-lg px-8 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-3"
            >
              Hubungi Konsultan SKK Sekarang
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
