/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState, useMemo, type ChangeEvent, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, Building2, Building, BookOpen, Utensils, Shield, FileText, CheckCircle2, ChevronLeft, ChevronRight, Download, ExternalLink, Star, ZoomIn, X, Menu, ChevronDown, Award, ShieldCheck, Layers, Globe, FileCheck, Briefcase, Clock, Sparkles, Check, HelpCircle, BadgeCheck, HardHat } from 'lucide-react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { LegalityWatermarkBackground, SubPageLegalityTriad, HomeBannerCornerBadges, InstitutionBadge, GoldenSealBadge, VerifiedShieldBadge } from './components/LegalityBadges';
import { SKKLandingPage } from './components/SKKLandingPage';

function ScrollToHash() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, pathname]);
  return null;
}

function ExecutiveNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setIsPinned(false);
  }, [location.pathname]);

  // Click outside listener to close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
        setIsPinned(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    if (!isPinned) {
      setServicesOpen(false);
    }
  };

  const handleToggleClick = (e: ReactMouseEvent) => {
    e.stopPropagation();
    if (isPinned) {
      setIsPinned(false);
      setServicesOpen(false);
    } else {
      setIsPinned(true);
      setServicesOpen(true);
    }
  };

  const serviceSubItems = [
    { label: 'PT. Perseorangan', href: '/pt-perseorangan' },
    { label: 'PT. Perseroan', href: '/pt-perseroan' },
    { label: 'CV Komanditer', href: '/cv-komanditer' },
    { label: 'Pendirian Yayasan', href: '/pendirian-yayasan' },
    { label: 'SPP-IRT', href: '/spp-irt' },
    { label: 'Pendaftaran Merek HAKI', href: '/pendaftaran-merek-haki' },
    { label: 'NIB Perorangan & Badan', href: '/nib' },
    { label: 'Sertifikasi ISO', href: '/sertifikasi-iso' },
    { label: 'SKK Konstruksi (LPJK PUPR)', href: '/skk-konstruksi' }
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#08173e]/95 backdrop-blur-md shadow-2xl py-3 border-b border-white/10' 
        : 'bg-gradient-to-b from-black/85 via-black/40 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left: Brand & Logo Kasih Izin */}
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src="/Logo_Kasih_Izin.jpg" 
            alt="Logo Kasih Izin" 
            className="w-10 h-10 rounded-full object-contain bg-white p-0.5 shadow-md border-2 border-[#f5c518] group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <span className="text-white font-extrabold tracking-wider text-xl uppercase font-sans leading-tight">
              KASIH IZIN
            </span>
            <span className="text-[10px] text-[#f5c518] font-bold tracking-widest uppercase">
              Legal Business Solutions
            </span>
          </div>
        </Link>

        {/* Center / Right: Nav items */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <Link 
            to="/about" 
            className={`text-sm font-medium transition-colors hover:text-[#f5c518] ${
              location.pathname === '/about' ? 'text-[#f5c518]' : 'text-white/95'
            }`}
          >
            Tentang Kami
          </Link>

          {/* Layanan with Dropdown (Menempel, Zero Gap, Stay open on click) */}
          <div 
            ref={dropdownRef}
            className="relative py-2" 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={handleToggleClick}
              type="button"
              className="flex items-center gap-1.5 text-sm font-medium text-white/95 hover:text-[#f5c518] transition-colors focus:outline-none cursor-pointer"
            >
              <span>Layanan Perizinan</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#f5c518]' : ''}`} />
            </button>

            {servicesOpen && (
              <div 
                className="absolute top-full left-0 mt-0 w-64 bg-[#08173e] border border-blue-400/30 rounded-xl shadow-2xl py-2 z-50 backdrop-blur-xl animate-in fade-in duration-150"
              >
                {/* Hit-bridge to ensure mouse movement never leaves trigger zone */}
                <div className="absolute -top-3 left-0 right-0 h-3" />
                {serviceSubItems.map((sub, idx) => (
                  <Link
                    key={idx}
                    to={sub.href}
                    onClick={() => {
                      setServicesOpen(false);
                      setIsPinned(false);
                    }}
                    className="block px-4 py-2.5 text-xs font-medium text-slate-200 hover:text-white hover:bg-blue-900/70 transition-colors mx-1 rounded-lg"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Top-Level Mandiri: SKK Konstruksi */}
          <Link 
            to="/skk-konstruksi" 
            className={`text-sm font-bold transition-all hover:text-[#f5c518] flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${
              location.pathname === '/skk-konstruksi' 
                ? 'text-[#f5c518] border-[#f5c518]/60 bg-[#f5c518]/15 shadow-md' 
                : 'text-white border-blue-400/30 hover:border-[#f5c518]/50 bg-blue-950/50'
            }`}
          >
            <HardHat className="w-4 h-4 text-[#f5c518]" />
            <span>SKK Konstruksi</span>
          </Link>

          <Link 
            to="/penjelasan-seputar-legalitas" 
            className={`text-sm font-medium transition-colors hover:text-[#f5c518] ${
              location.pathname === '/penjelasan-seputar-legalitas' ? 'text-[#f5c518]' : 'text-white/95'
            }`}
          >
            Penjelasan Legalitas
          </Link>

          <Link 
            to="/#testimoni" 
            className="text-sm font-medium text-white/95 hover:text-[#f5c518] transition-colors"
          >
            Testimoni
          </Link>

          <Link 
            to="/kbli-2020" 
            className={`text-sm font-medium transition-colors hover:text-[#f5c518] ${
              location.pathname === '/kbli-2020' ? 'text-[#f5c518]' : 'text-white/95'
            }`}
          >
            KBLI 2020
          </Link>

          <Link 
            to="/contact" 
            className={`text-sm font-medium transition-colors hover:text-[#f5c518] ${
              location.pathname === '/contact' ? 'text-[#f5c518]' : 'text-white/95'
            }`}
          >
            Kontak
          </Link>

          {/* Right Button: White pill button 'Konsultasi Gratis' */}
          <a
            href="https://wa.me/6289526202232"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-6 py-2.5 rounded-full shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Konsultasi Gratis
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="https://wa.me/6289526202232"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-slate-950 font-bold text-xs px-4 py-1.5 rounded-full shadow"
          >
            Konsultasi
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-[#f5c518] focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#08173e] border-t border-blue-900/50 px-6 py-6 shadow-2xl flex flex-col gap-4 animate-in fade-in duration-200">
          <Link to="/about" className="text-white text-sm font-medium py-2 border-b border-blue-900/40">
            Tentang Kami
          </Link>
          <Link to="/skk-konstruksi" className="text-[#f5c518] text-sm font-bold py-2 border-b border-blue-900/40 flex items-center gap-2">
            <HardHat className="w-4 h-4 text-[#f5c518]" />
            <span>SKK Konstruksi (510+ Jabker)</span>
          </Link>
          <div className="py-2 border-b border-blue-900/40">
            <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">Layanan Perizinan:</div>
            <div className="grid grid-cols-2 gap-2 pl-2">
              {serviceSubItems.map((sub, idx) => (
                <Link key={idx} to={sub.href} className="text-xs text-slate-300 hover:text-white py-1">
                  {sub.label}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/penjelasan-seputar-legalitas" className="text-white text-sm font-medium py-2 border-b border-blue-900/40">
            Penjelasan Legalitas
          </Link>
          <Link to="/#testimoni" className="text-white text-sm font-medium py-2 border-b border-blue-900/40">
            Testimoni Klien
          </Link>
          <Link to="/kbli-2020" className="text-white text-sm font-medium py-2 border-b border-blue-900/40">
            KBLI 2020
          </Link>
          <Link to="/contact" className="text-white text-sm font-medium py-2">
            Kontak
          </Link>
        </div>
      )}
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="bg-slate-950 min-h-screen font-sans text-slate-100 antialiased selection:bg-amber-400 selection:text-slate-950 flex flex-col">
        <ExecutiveNavbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/pt-perseorangan" element={<PTPerseorangan />} />
            <Route path="/pt-perseroan" element={<PTPerseroan />} />
            <Route path="/cv-komanditer" element={<CVKomanditer />} />
            <Route path="/pendirian-yayasan" element={<PendirianYayasan />} />
            <Route path="/spp-irt" element={<SPPIRT />} />
            <Route path="/pendaftaran-merek-haki" element={<PendaftaranMerekHAKI />} />
            <Route path="/nib" element={<NIB />} />
            <Route path="/sertifikasi-iso" element={<SertifikasiISO />} />
            <Route path="/skk-konstruksi" element={<SKKLandingPage />} />
            <Route path="/penjelasan-seputar-legalitas" element={<PenjelasanLegalitas />} />
            <Route path="/paket-website-perusahaan" element={<PaketWebsitePerusahaan />} />
            <Route path="/kbli-2020" element={<KBLI2020 />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}

function PTPerseroan() {
  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-8 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">PT. Perseroan</h1>
            <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Membangun entitas bisnis formal dengan kredibilitas tinggi, memberikan kepercayaan lebih kepada mitra bisnis dan investor.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/20 aspect-[4/3] bg-slate-900">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img 
                  src="/PT_Perseroan_Hero.jpeg" 
                  alt="Kepercayaan Bisnis" 
                  className="w-full h-full object-cover filter brightness-115 contrast-105 saturate-105 transition-all duration-300"
                />
              </div>
              <SubPageLegalityTriad page="pt-perseroan" />
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Manfaat Perseroan Terbatas (PT)</h2>
          <p className="text-lg text-slate-300 mb-8">PT memiliki banyak manfaat bagi pendiri perusahaan meliputi :</p>
          <div className="grid gap-6">
            {[
              "Kepemilikan PT lebih jelas dan sistemnya disusun berdasarkan kepemilikan saham",
              "Aktivitas bisnis yang lebih banyak karena beberapa bidang usaha diharuskan menggunakan badan usaha PT untuk beroperasi",
              "Bentuk usaha sudah badan hukum",
              "Fleksibilitas dalam pengambilan keputusan dan operasional bisnis",
              "Memiliki akses yang lebih terpercaya.",
              "Dari segi perpajakan lebih menguntungkan"
            ].map((manfaat, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-200 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#f5c518] uppercase tracking-wide">
              “Pilihan Bijak: Harga Termurah, Bonus Melimpah!”
            </h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto mt-4">
            {[1, 2].map((num) => (
              <div key={num} className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/80 p-2">
                <img 
                  src={`/PT.Perseroan_${num}.webp`} 
                  alt={`PT Perseroan Info ${num}`} 
                  className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Konsultasi Pendirian PT <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function PTPerseorangan() {
  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-8 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">PT. Perseorangan</h1>
            <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Mulai UMKM Anda dengan badan hukum resmi. Solusi tepat untuk pengusaha individu yang ingin membangun bisnis dengan fondasi yang kuat.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/20 aspect-[4/3] bg-slate-900">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop" 
                  alt="Individu atau kelompok yang ingin memulai umkm" 
                  className="w-full h-full object-cover filter brightness-115 contrast-105 saturate-105 transition-all duration-300"
                />
              </div>
              <SubPageLegalityTriad page="pt-perseorangan" />
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Manfaat Perseroan Terbatas (PT) Perorangan bagi pendiri perusahaan meliputi :</h2>
          <div className="grid gap-6">
            {[
              "Kepemilikan PT lebih jelas dan sistemnya disusun berdasarkan kepemilikan saham",
              "Aktifitas bisnis yang lebih banyak karena beberapa bidang usaha diharuskan menggunakan badan usaha PT untuk beroperasi",
              "Bentuk usaha sudah badan hukum",
              "Badan usaha PT dipandang memiliki akses yang lebih terpercaya",
              "Dari segi perpajakan lebih menguntungkan"
            ].map((manfaat, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-200 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#f5c518] uppercase tracking-wide">“Pilihan Bijak: Harga Termurah, Bonus Melimpah!”</h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/80 p-2">
                <img 
                  src={`/PT.Perseorangan_${num}.webp`} 
                  alt={`Harga dan Bonus PT Perseorangan ${num}`} 
                  className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Pesan Sekarang <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function Home() {
  return (
    <>
      <ScrollHero />
      <Stats />
      <Services />
      <Testimonials />
    </>
  );
}

function CVKomanditer() {
  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-8 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">CV Komanditer</h1>
            <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Solusi tepat untuk memulai usaha dengan struktur permodalan yang fleksibel dan proses pendirian yang cepat.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/20 aspect-[4/3] bg-slate-900">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img 
                  src="/cv_hero_illustration.jpeg" 
                  alt="CV Komanditer" 
                  className="w-full h-full object-cover filter brightness-115 contrast-105 saturate-105 transition-all duration-300"
                />
              </div>
              <SubPageLegalityTriad page="cv" />
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Manfaat Persekutuan Komanditer (CV)</h2>
          <p className="text-lg text-slate-300 mb-8">CV memiliki banyak manfaat bagi pendiri perusahaan meliputi :</p>
          <div className="grid gap-6">
            {[
              "Lindungi kekayaan pribadi Anda dari risiko bisnis.",
              "Fleksibilitas Pembagian Keuntungan.",
              "Manfaatkan potensi pengurangan pajak untuk biaya operasional.",
              "Tentukan sendiri bagaimana keuntungan dibagi antara mitra.",
              "Hentikan bisnis dengan lebih mudah jika dibutuhkan.",
              "Fleksibilitas Pembagian Keuntungan."
            ].map((manfaat, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-200 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#f5c518] uppercase tracking-wide">
              “Pilihan Bijak: Harga Termurah, Bonus Melimpah!”
            </h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto mt-4">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/80 p-2">
              <img 
                src="/CV_Komanditer_Hero.webp" 
                alt="Paket CV Komanditer" 
                className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/80 p-2">
              <img 
                src="/CV_Komanditer_1.webp" 
                alt="Info CV Komanditer" 
                className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Konsultasi Pendirian CV <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function About() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Tentang Kami</h1>
            <h2 className="text-xl md:text-2xl font-semibold text-[#f5c518] uppercase tracking-wide">Bantu UMKM Naik Kelas</h2>
          </div>
          
          <div className="w-20 h-1 bg-[#f5c518] rounded-full"></div>
          
          <div className="prose prose-invert prose-lg text-slate-300">
            <p className="leading-relaxed">
              Kasih Izin adalah bagian dari PT. JURAGAN DUA ENAM yang memberikan layanan legalitas perusahaan untuk membantu para pengusaha dan pelaku bisnis mengembangkan potensi bisnis mereka. Kami terdiri dari tim ahli di bidang legalitas perusahaan yang berdedikasi untuk memberikan solusi inovatif dan terpercaya yang optimal dan sesuai dengan kebutuhan klien.
            </p>
            <p className="leading-relaxed">
              Kami mengutamakan kepuasan pelanggan dengan memberikan layanan yang profesional, transparan, dan terpercaya. Dengan layanan kami, kami berharap dapat membantu Anda menjadi pengaruh dalam bidang bisnis Anda dan mencapai kesuksesan yang diinginkan. Terima kasih telah mempercayakan kami sebagai mitra bisnis Anda di Kasih izin.
            </p>
          </div>
          
          <div className="mt-4">
            <Link to="/#layanan" className="inline-flex items-center justify-center gap-2 font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-md">
              Lihat Layanan Kami <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        
        <div className="flex-1 w-full max-w-md md:max-w-none">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-blue-500/20 aspect-square md:aspect-[4/5] lg:aspect-square bg-slate-900">
            <img 
              src="/about-image.jpeg" 
              alt="Tim Kasih Izin membantu UMKM" 
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollHero() {
  const bannerCandidates = useMemo(() => [
    '/Banner Kasih Izin_New.jpeg',
    '/banner kasih izin_new.jpg',
    '/banner_kasih_izin_new.jpg',
    '/Banner_Kasih_Izin_New.jpeg',
    '/assets/hero-banner.png'
  ], []);

  const [candidateIndex, setCandidateIndex] = useState(0);

  const handleImageError = () => {
    if (candidateIndex < bannerCandidates.length - 1) {
      setCandidateIndex(prev => prev + 1);
    }
  };

  return (
    <div className="w-full bg-slate-950 pt-36 sm:pt-40 md:pt-44 pb-12 relative overflow-hidden">
      {/* Background Watermark Legalitas */}
      <LegalityWatermarkBackground />

      <div className="max-w-[1536px] mx-auto px-3 sm:px-6 md:px-8 relative z-10">
        {/* Header Akreditasi Resmi Kasih Izin (Di Atas Banner - Bersih & Rapi Tanpa Menghalangi Gambar) */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1 sm:px-2">
          <div className="inline-flex items-center gap-2.5 bg-[#0d2258]/90 backdrop-blur-md px-4 py-2 rounded-full border border-blue-400/40 text-white shadow-xl">
            <Shield className="w-4 h-4 text-[#f5c518] flex-shrink-0" />
            <span className="text-xs sm:text-sm font-bold tracking-wide text-[#f5c518]">MITRA RESMI LEGALITAS JAWA BARAT</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
            <span className="text-[11px] sm:text-xs text-blue-200 hidden sm:inline">SK AHU & OSS Terdaftar</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-300 font-medium bg-slate-900/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-blue-500/20">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Pendampingan Legalitas Lengkap, Cepat & Bergaransi</span>
          </div>
        </div>

        {/* Gambar Kasih Izin: Bersih 100% tanpa ada lencana yang menimpa teks / tombol banner */}
        <div className="relative w-full rounded-2xl md:rounded-[32px] overflow-hidden shadow-2xl border border-blue-500/30 bg-slate-950">
          <img
            src={bannerCandidates[candidateIndex]}
            onError={handleImageError}
            alt="PT. Kasih Izin Indonesia - Legal Business Solutions"
            className="w-full h-auto block object-contain filter brightness-105 contrast-105 transition-all duration-300"
          />
        </div>

        {/* 4 Lencana Akreditasi & Legalitas Resmi (Tersusun Presisi Tepat di Bawah Banner Tanpa Menghalangi Teks) */}
        <div className="mt-5 sm:mt-6">
          <HomeBannerCornerBadges />
        </div>

        {/* Teks Kasih Izin, Biro Jasa Legalitas hingga Jaminan Izin Tuntas: Tepat di Bawah Gambar */}
        <div className="pt-8 md:pt-12 pb-6 max-w-5xl px-2 sm:px-4">
          {/* Eyebrow Label */}
          <div className="flex items-center gap-3 text-[#f5c518] font-bold tracking-widest text-xs sm:text-sm uppercase mb-4">
            <span className="w-10 h-[2.5px] bg-[#f5c518] inline-block rounded-full"></span>
            <span>KASIH IZIN • BIRO JASA LEGALITAS RESMI</span>
          </div>

          {/* Headline Utama */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.12] uppercase mb-5">
            Solusi Legalitas & Perizinan Usaha Terpercaya
          </h1>

          {/* Paragraf Keterangan */}
          <p className="text-slate-200 text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-8 max-w-4xl">
            Bantu UMKM dan pengusaha naik kelas dengan legalitas resmi, proses kilat tanpa repot, dan jaminan izin tuntas sesuai regulasi pemerintah.
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/6289526202232"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold text-base px-8 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
            >
              Konsultasi WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#layanan"
              className="bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-base px-8 py-4 rounded-full border border-blue-400/30 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2"
            >
              Lihat Layanan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnimatedStatNumber({
  value,
  duration = 2000,
  suffix = '',
  prefix = '',
  useLocaleDot = true,
  isVisible = false
}: {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  useLocaleDot?: boolean;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Luxury smooth easeOutExpo deceleration curve
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * value);
      
      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isVisible, value, duration]);

  const formattedNumber = useLocaleDot
    ? count.toLocaleString('id-ID')
    : count.toString();

  return (
    <span>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
}

function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Runs animation once when user scrolls into view
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Docked Executive Stat Bar with Kasih Izin Metrics & Scroll Counter Animation */}
      <div ref={containerRef} className="w-full bg-[#0d2258] relative z-20 -mt-6 md:-mt-8 shadow-2xl">
        <div className="max-w-7xl mx-auto rounded-t-3xl md:rounded-t-[36px] bg-[#0d2258] px-6 md:px-12 pt-8 pb-10 border-t border-blue-400/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-blue-800/60">
            <div className="flex flex-col items-center justify-center text-center px-4 pt-4 md:pt-0">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight tabular-nums">
                <AnimatedStatNumber value={1500} suffix="+" isVisible={isVisible} />
              </div>
              <div className="text-xs sm:text-sm font-bold tracking-widest text-[#f5c518] uppercase mt-2">DOKUMEN & IZIN TERBIT</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4 pt-4 md:pt-0">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight tabular-nums">
                <AnimatedStatNumber value={500} suffix="+" isVisible={isVisible} />
              </div>
              <div className="text-xs sm:text-sm font-bold tracking-widest text-[#f5c518] uppercase mt-2">BADAN USAHA RESMI</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4 pt-4 md:pt-0">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight tabular-nums">
                <AnimatedStatNumber value={100} suffix="%" isVisible={isVisible} />
              </div>
              <div className="text-xs sm:text-sm font-bold tracking-widest text-[#f5c518] uppercase mt-2">RESMI & TERVERIFIKASI</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-4 pt-4 md:pt-0">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight tabular-nums">
                <AnimatedStatNumber value={27} isVisible={isVisible} />
              </div>
              <div className="text-xs sm:text-sm font-bold tracking-widest text-[#f5c518] uppercase mt-2">KAB/KOTA JABAR & NASIONAL</div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Detailed Benefits Section */}
      <section className="py-20 bg-slate-900 text-white border-y border-slate-800" id="kenapa">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950 border border-blue-700/50 text-[#f5c518] text-xs font-bold uppercase tracking-wider w-fit">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#f5c518]" /> Legal Business Solution
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-white">
                Dipercaya pelaku usaha di Jawa Barat dan sekitarnya
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Kami mengurus pendirian PT, CV, NIB, dan izin usaha lainnya — cepat, sesuai regulasi resmi, tanpa Anda harus bolak-balik ke instansi.
              </p>
              <a 
                href="https://wa.me/6289526202232" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-2 font-bold text-sm bg-[#f5c518] hover:bg-[#e6b800] text-slate-950 px-7 py-3.5 rounded-full transition-all hover:scale-105 active:scale-95 w-fit mt-4 shadow-xl"
              >
                Konsultasi Sekarang <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-8 rounded-3xl bg-[#0c235c]/50 border border-blue-900/60 shadow-lg flex flex-col gap-2">
                <div className="text-4xl font-black text-[#f5c518]">7+</div>
                <div className="text-sm font-medium text-slate-300">Jenis layanan perizinan legal</div>
              </div>
              <div className="p-8 rounded-3xl bg-[#0c235c]/50 border border-blue-900/60 shadow-lg flex flex-col gap-2">
                <div className="text-4xl font-black text-[#f5c518]">Resmi</div>
                <div className="text-sm font-medium text-slate-300">Mitra DPMPTSP Jawa Barat</div>
              </div>
              <div className="p-8 rounded-3xl bg-[#0c235c]/50 border border-blue-900/60 sm:col-span-2 shadow-lg flex flex-col gap-2">
                <div className="text-4xl font-black text-[#f5c518]">Online</div>
                <div className="text-sm font-medium text-slate-300">Proses kilat tanpa antre panjang</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Services() {
  const services = [
    { 
      icon: <Building2 className="w-5 h-5"/>, 
      image: "/Kasih_Izin_PT-Perorangan.jpg",
      title: "PT Perorangan", 
      desc: "Untuk usaha mikro dan kecil yang ingin badan hukum resmi tanpa modal besar." 
    },
    { 
      icon: <Building className="w-5 h-5"/>, 
      image: "/Kasih_Izin_Legalitas_PT.jpg",
      title: "PT Perseroan", 
      desc: "Struktur PT standar untuk bisnis yang berkembang dan butuh mitra atau investor." 
    },
    { 
      icon: <FileText className="w-5 h-5"/>, 
      image: "/Kasih_Izin_Legalitas_CV.jpg",
      title: "CV Komanditer", 
      desc: "Alternatif badan usaha dengan proses pendirian yang lebih sederhana dari PT." 
    },
    { 
      icon: <Shield className="w-5 h-5"/>, 
      image: "/pendirian_yayasan_1.webp",
      title: "Pendirian Yayasan", 
      desc: "Mendirikan badan hukum untuk kegiatan sosial, keagamaan, dan kemanusiaan." 
    },
    { 
      icon: <Utensils className="w-5 h-5"/>, 
      image: "/spp_irt_1.webp",
      title: "SPP-IRT", 
      desc: "Perizinan Pangan Industri Rumah Tangga untuk menjamin keamanan dan mutu produk." 
    },
    { 
      icon: <CheckCircle2 className="w-5 h-5"/>, 
      image: "/pendaftaran_merek_1.webp",
      title: "Pendaftaran Merek HAKI", 
      desc: "Lindungi identitas bisnis Anda dan jadikan sebagai tanda pengenal eksklusif untuk produk Anda." 
    },
    { 
      icon: <FileText className="w-5 h-5"/>, 
      image: "/jasa_nib_perorangan.webp",
      title: "NIB Perorangan dan Badan", 
      desc: "Nomor Induk Berusaha (NIB) sebagai identitas pelaku usaha dan akses untuk berbagai izin usaha." 
    },
    { 
      icon: <Award className="w-5 h-5"/>, 
      image: "/Kasih_Izin_ISO.jpeg",
      title: "Sertifikasi ISO", 
      desc: "Standardisasi manajemen mutu internasional (ISO 9001, 14001, 45001, 27001, 37001) berakreditasi resmi KAN & Internasional (IAF) untuk meningkatkan kredibilitas, memenuhi prasyarat tender LPSE BUMN/pemerintah, dan membuka pasar global.",
      detailLink: "/sertifikasi-iso"
    },
    { 
      icon: <HardHat className="w-5 h-5"/>, 
      image: "/Banner SKK.jpeg",
      title: "SKK Konstruksi (LPJK PUPR)", 
      desc: "Sertifikasi Kompetensi Kerja (SKK) Konstruksi resmi berakreditasi LPJK Kementerian PUPR dan BNSP RI. Tersedia 510+ Jabatan Kerja Running (Sipil, Mekanikal, Manajemen K3, Tata Lingkungan, Arsitektur, Lanskap, BIM) Jenjang 1 - 9 untuk prasyarat SBU Konstruksi dan tender LPSE.",
      detailLink: "/skk-konstruksi"
    }
  ];

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-800" id="layanan">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col items-center text-center gap-4 mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950 border border-blue-700/50 text-[#f5c518] text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-[#f5c518]" />
            <span>Portofolio Layanan</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Layanan Perizinan & Legalitas</h2>
          <div className="w-16 h-1 bg-[#f5c518] rounded-full my-1"></div>
          <p className="text-base text-slate-300 leading-relaxed max-w-xl">
            Pilih jenis badan usaha atau perizinan yang Anda butuhkan. Tim ahli kami mengawal dari kelengkapan dokumen hingga izin resmi terbit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <div key={i} className="group p-6 md:p-8 rounded-3xl bg-[#0a1945]/60 border border-blue-900/60 shadow-xl flex flex-col gap-6 hover:shadow-2xl hover:border-[#f5c518]/50 transition-all duration-300">
              {s.image ? (
                <div className="w-full rounded-2xl overflow-visible bg-slate-900/80 relative p-2 border border-blue-900/40">
                  <div className="rounded-xl overflow-hidden">
                    <img 
                      src={s.image} 
                      alt={s.title} 
                      className="w-full h-auto object-contain rounded-xl filter brightness-115 contrast-105" 
                    />
                  </div>
                  <div className="absolute top-6 left-6 w-12 h-12 bg-[#0d2258]/95 backdrop-blur-sm border border-blue-500/40 rounded-xl flex items-center justify-center text-[#f5c518] shadow-md z-10">
                    {s.icon}
                  </div>

                  {/* Lencana Legalitas Formal di Samping Kartu Layanan (Total 8-10 di Landing Page Utama) */}
                  {s.title === "PT Perorangan" && (
                    <>
                      <InstitutionBadge
                        institution="AHU Perorangan"
                        title="Sertifikat PT Mandiri Sah"
                        code="SK Menkumham RI"
                        theme="emerald"
                        icon="shield"
                        position="top-right"
                        className="animate-float-gentle"
                      />
                      <GoldenSealBadge
                        title="PISAH HARTA PRIBADI"
                        subtitle="Modal 1 Pendiri"
                        position="bottom-right"
                        className="hidden sm:flex"
                      />
                    </>
                  )}

                  {s.title === "PT Perseroan" && (
                    <InstitutionBadge
                      institution="Kemenkumham RI"
                      title="Pengesahan Badan Hukum PT"
                      code="Akta Notaris Sah RI"
                      theme="blue"
                      icon="building"
                      position="top-right"
                      className="animate-float-reverse"
                    />
                  )}

                  {s.title === "CV Komanditer" && (
                    <GoldenSealBadge
                      title="STRUKTUR PERMODALAN"
                      subtitle="SIUP & NIB Efektif"
                      position="bottom-right"
                      className="hidden sm:flex"
                    />
                  )}

                  {s.title === "NIB Perorangan dan Badan" && (
                    <InstitutionBadge
                      institution="Kementerian Investasi"
                      title="NIB OSS RBA Aktif Efektif"
                      code="KBLI 2020 Terdaftar"
                      theme="emerald"
                      icon="file"
                      position="top-right"
                      className="animate-float-gentle"
                    />
                  )}

                  {s.title === "Sertifikasi ISO" && (
                    <InstitutionBadge
                      institution="KAN & IAF Global"
                      title="Akreditasi Mutu ISO"
                      code="Prasyarat Tender LPSE BUMN"
                      theme="gold"
                      icon="award"
                      position="top-right"
                      className="animate-float-reverse"
                    />
                  )}

                  {s.title.includes("SKK") && (
                    <InstitutionBadge
                      institution="LPJK PUPR & BNSP"
                      title="510+ Jabker Running"
                      code="Jenjang 1-9 Sah SIKI"
                      theme="emerald"
                      icon="award"
                      position="top-right"
                      className="animate-float-gentle"
                    />
                  )}
                </div>
              ) : (
                <div className="w-12 h-12 bg-blue-950 border border-blue-800 rounded-xl flex items-center justify-center text-[#f5c518] group-hover:bg-[#f5c518] group-hover:text-slate-950 transition-colors">
                  {s.icon}
                </div>
              )}
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-white group-hover:text-[#f5c518] transition-colors">{s.title}</h3>
                <p className="text-lg text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="text-base font-bold text-slate-950 flex items-center gap-2 hover:gap-3 transition-all w-max bg-[#f5c518] hover:bg-[#e6b800] px-7 py-3 rounded-full shadow-lg">
                  Order sekarang <ArrowRight className="w-4 h-4"/>
                </a>
                {s.detailLink && (
                  <Link to={s.detailLink} className="text-sm font-semibold text-white hover:text-[#f5c518] px-6 py-3 rounded-full border border-blue-400/40 hover:border-[#f5c518] bg-blue-950/70 hover:bg-blue-900/60 transition-all flex items-center gap-2 shadow-md">
                    {s.title.includes('SKK') ? 'Eksplorasi 510+ Jabker SKK' : 'Lihat Penjelasan ISO'} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const testimonials = [
    {
      src: "/testimonials/wp-17362279187651564239156421803595.jpg",
      title: "Testimoni Legalitas Usaha",
      category: "Pendirian PT"
    },
    {
      src: "/testimonials/wp-17362282257892445089715819038977.jpg",
      title: "Penerbitan Izin Cepat & Terpercaya",
      category: "NIB & Izin Usaha"
    },
    {
      src: "/testimonials/wp-17362282259716236967129016409752.jpg",
      title: "Respon Cepat & Amanah",
      category: "PT Perorangan"
    },
    {
      src: "/testimonials/wp-17362283191981101570859247057617.jpg",
      title: "Kepuasan Layanan Klien",
      category: "CV Komanditer"
    },
    {
      src: "/testimonials/wp-17362299268634092909673000701311-e1736230257924.jpg",
      title: "Legalitas Usaha Selesai Tuntas",
      category: "Pendirian PT"
    },
    {
      src: "/testimonials/wp-17388964224983784876373826968412-edited.jpg",
      title: "Dokumen Resmi Terbit",
      category: "NIB & OSS RBA"
    },
    {
      src: "/testimonials/wp-17389018731967853694039475457519-edited.jpg",
      title: "Bimbingan Legalitas Lengkap",
      category: "PT Perorangan"
    },
    {
      src: "/testimonials/wp-17389096606094779652742662577310-edited.jpg",
      title: "Proses Transparan & Jelas",
      category: "Merek HAKI"
    },
    {
      src: "/testimonials/wp-17389096606734964706109651960511-edited.jpg",
      title: "Klien Sangat Terbantu",
      category: "SPP-IRT"
    },
    {
      src: "/testimonials/wp-17389096607254422582524305552682-edited.jpg",
      title: "Pelayanan Profesional & Ramah",
      category: "Legalitas UMKM"
    },
    {
      src: "/testimonials/wp-17442579598101253681414722111080-edited.jpg",
      title: "Legalitas Selesai Tanpa Ribet",
      category: "PT Perseroan"
    },
    {
      src: "/testimonials/wp-17474419010576513853058041664390-edited.jpg",
      title: "Izin Usaha Resmi Kemenkumham",
      category: "Pendirian PT"
    },
    {
      src: "/testimonials/wp-17567998215545521345739363932145-edited.jpg",
      title: "Proses Cepat & Tepat Waktu",
      category: "CV Komanditer"
    },
    {
      src: "/testimonials/wp-17567998238996380195052897037260-edited.jpg",
      title: "Pengurusan Izin Tuntas & Resmi",
      category: "Legalitas Usaha"
    },
    {
      src: "/testimonials/img-20241113-wa00045973084023840580714-edited.jpg",
      title: "Chat Kepuasan Pelanggan",
      category: "Konsultasi Legalitas"
    },
    {
      src: "/testimonials/img-20250410-wa0028591192362049789008-edited.jpg",
      title: "Rekomendasi Pelaku Bisnis",
      category: "Pendirian Yayasan"
    },
    {
      src: "/testimonials/whatsapp-image-2025-01-27-at-23.30.11-edited.jpeg",
      title: "Hasil Kerja Maksimal & Berkas Lengkap",
      category: "PT Perorangan"
    },
    {
      src: "/testimonials/whatsapp-image-2025-02-13-at-11.53.22-edited.jpeg",
      title: "Testimoni Nyata Klien",
      category: "NIB Perorangan"
    }
  ];

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % testimonials.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + testimonials.length) % testimonials.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'Escape') setSelectedImageIndex(null);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex]);

  return (
    <section className="py-24 bg-slate-900 border-t border-slate-800" id="testimoni">
      <div className="max-w-6xl mx-auto px-8">
        {/* Header Testimoni */}
        <div className="flex flex-col items-center text-center gap-4 mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-950 border border-blue-700/50 text-[#f5c518] text-sm font-semibold shadow-md">
            <Star className="w-4 h-4 fill-[#f5c518] text-[#f5c518]" />
            <span>Testimoni Klien Resmi</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Bukti Nyata Kepuasan Klien Kami
          </h2>
          <div className="w-20 h-1 bg-[#f5c518] rounded-full my-1"></div>
          <p className="text-lg text-slate-300 leading-relaxed">
            Ratusan pelaku usaha, UMKM, hingga perseroan telah mempercayakan pengurusan legalitas dan perizinan usaha mereka kepada kami. Berikut dokumentasi percakapan dan testimoni langsung dari klien kami.
          </p>
        </div>

        {/* Masonry Grid Testimoni */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-[#0a1945]/60 border border-blue-900/60 shadow-lg hover:shadow-2xl hover:border-[#f5c518]/60 transition-all duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden bg-slate-950/80 p-2">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                
                {/* Hover overlay with badge */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex flex-col justify-between p-4 m-2 pointer-events-none">
                  <span className="self-start px-3 py-1 bg-[#f5c518] text-slate-950 text-xs font-bold rounded-full shadow-md">
                    {item.category}
                  </span>
                  <div className="self-center bg-[#0d2258]/95 text-white border border-blue-400/30 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg backdrop-blur-sm">
                    <ZoomIn className="w-4 h-4 text-[#f5c518]" />
                    Perbesar Foto
                  </div>
                  <span className="text-xs text-white/95 font-medium">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Konsultasi Testimoni */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#0d2258] to-[#0a1945] border border-blue-700/60 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left shadow-2xl">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Ingin Legalitas Usaha Anda Cepat Terbit?
            </h3>
            <p className="text-slate-200 text-base md:text-lg max-w-xl">
              Konsultasikan kebutuhan perizinan dan pendirian badan usaha Anda bersama tim ahli kami sekarang.
            </p>
          </div>
          <a
            href="https://wa.me/6289526202232"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-bold text-base bg-[#f5c518] hover:bg-[#e6b800] text-slate-950 px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl whitespace-nowrap"
          >
            Konsultasi Gratis via WhatsApp <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-200"
          onClick={() => setSelectedImageIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Info bar */}
            <div className="w-full flex items-center justify-between text-white mb-4 px-2">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                  {testimonials[selectedImageIndex].category}
                </span>
                <span className="text-sm text-slate-300 font-medium">
                  {testimonials[selectedImageIndex].title} ({selectedImageIndex + 1} dari {testimonials.length})
                </span>
              </div>
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                title="Tutup (Esc)"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Image Container */}
            <div className="relative w-full max-h-[80vh] flex items-center justify-center rounded-2xl overflow-hidden bg-slate-900/60 p-2 border border-white/10">
              <img
                src={testimonials[selectedImageIndex].src}
                alt={testimonials[selectedImageIndex].title}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl"
              />

              {/* Prev button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-blue-600 text-white flex items-center justify-center transition-all shadow-xl backdrop-blur-xs"
                title="Sebelumnya (Arrow Left)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-blue-600 text-white flex items-center justify-center transition-all shadow-xl backdrop-blur-xs"
                title="Selanjutnya (Arrow Right)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PendirianYayasan() {
  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-8 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Pendirian Yayasan</h1>
            <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Mendirikan badan hukum yang berfokus pada kegiatan sosial, amal, pendidikan, keagamaan, dan kemanusiaan untuk memberikan dampak positif bagi masyarakat.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/20 aspect-[4/3] bg-slate-900">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img 
                  src="/yayasan_hero.jpeg" 
                  alt="Pendirian Yayasan" 
                  className="w-full h-full object-cover filter brightness-115 contrast-105 saturate-105 transition-all duration-300"
                />
              </div>
              <SubPageLegalityTriad page="yayasan" />
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Mendirikan yayasan memiliki manfaat diantaranya:</h2>
          <div className="grid gap-6 mt-8">
            {[
              "Memfasilitasi kegiatan amal dan sosial.",
              "Mendukung pengembangan pendidikan, lingkungan dan kesehatan.",
              "Memberikan kesempatan bagi individu atau kelompok untuk memberikan sumbangan amal atau warisan mereka."
            ].map((manfaat, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600/30 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-200 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#f5c518] uppercase tracking-wide">
              Pendirian Yayasan
            </h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto mt-4">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/80 p-2">
              <img 
                src="/pendirian_yayasan_1.webp" 
                alt="Informasi Yayasan 1" 
                className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/80 p-2">
              <img 
                src="/pendirian_yayasan_2.webp" 
                alt="Informasi Yayasan 2" 
                className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Konsultasi Pendirian Yayasan <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function SPPIRT() {
  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-8 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">SPP-IRT</h1>
            <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Perizinan Pangan Industri Rumah Tangga (PIRT) bagi UMKM untuk menjamin legalitas, keamanan, dan kualitas produksi pangan.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/20 aspect-[4/3] bg-slate-900">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img 
                  src="/spp_irt_hero.jpeg" 
                  alt="Produksi Pangan UMKM" 
                  className="w-full h-full object-cover filter brightness-115 contrast-105 saturate-105 transition-all duration-300"
                />
              </div>
              <SubPageLegalityTriad page="sppirt" />
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Manfaat SPP-IRT bagi usaha pangan yaitu :</h2>
          <div className="mt-6 text-lg text-slate-200 leading-relaxed">
            Manfaat pembuatan PIRT (Pangan Industri Rumah Tangga) adalah untuk menjamin keamanan dan mutu produk pangan. PIRT juga menjadi bukti komitmen pelaku usaha untuk menjaga kualitas produk yang diproduksi.
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide leading-relaxed">
              Berikut adalah Biaya Layanan Pembuatan SPP-IRT di Kasih Izin Indonesia :
            </h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="max-w-3xl mx-auto mt-4">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/80 p-2">
              <img 
                src="/spp_irt_1.webp" 
                alt="Biaya Layanan SPP-IRT" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Konsultasi SPP-IRT <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function PendaftaranMerekHAKI() {
  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-8 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Pendaftaran Merek Dagang HAKI</h1>
            <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Daftarkan merek dagang Anda secara sah sebagai bentuk perlindungan hak kekayaan intelektual bisnis yang Anda rintis.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/20 aspect-[4/3] bg-slate-900">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img 
                  src="/merek_hero.jpeg" 
                  alt="Pendaftaran Merek Dagang HAKI" 
                  className="w-full h-full object-cover filter brightness-115 contrast-105 saturate-105 transition-all duration-300"
                />
              </div>
              <SubPageLegalityTriad page="merek" />
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Fungsi Pendaftaran Merek</h2>
          <div className="mt-6 text-lg text-slate-200 leading-relaxed">
            Sebagai alat bukti bagi pemilik yang berhak atas merek yang didaftarkan dan untuk mencegah orang lain memakai merek yang sama keseluruhan atau pada pokoknya dalam peredaran untuk produk sejenis. Serta sebagai tanda pengenal bagi produk Anda.
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide leading-relaxed uppercase">
              Dokumen Persyaratan Pendaftaran Merek
            </h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mt-4">
            <div className="bg-slate-900/90 p-8 rounded-3xl shadow-xl border border-slate-800 flex flex-col gap-4 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-[#f5c518] border-b border-slate-800 pb-4">Pendaftar Perorangan:</h3>
              <ul className="space-y-3 mt-2">
                <li className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Foto/scan KTP</span>
                </li>
                <li className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Scan tanda tangan</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-slate-900/90 p-8 rounded-3xl shadow-xl border border-slate-800 flex flex-col gap-4 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-[#f5c518] border-b border-slate-800 pb-4">Pendaftar Badan Usaha:</h3>
              <ul className="space-y-3 mt-2">
                <li className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Foto/scan KTP Direktur</span>
                </li>
                <li className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Foto/scan NPWP Perusahaan</span>
                </li>
                <li className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Scan tanda tangan Direktur</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/90 p-8 rounded-3xl shadow-xl border border-slate-800 flex flex-col gap-4 md:col-span-2 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-[#f5c518] border-b border-slate-800 pb-4">Data Merek:</h3>
              <ul className="space-y-3 mt-2 grid sm:grid-cols-2">
                <li className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Nama merek</span>
                </li>
                <li className="flex items-center gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>File logo merek (JPG)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto w-full mt-4">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/80 p-2">
            <img 
              src="/pendaftaran_merek_1.webp" 
              alt="Pendaftaran Merek HAKI" 
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Konsultasi Pendaftaran Merek <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function NIB() {
  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-8 max-w-5xl mx-auto min-h-screen relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">NIB Perorangan dan Badan</h1>
            <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Nomor Induk Berusaha (NIB) adalah identitas resmi Anda sebagai pelaku usaha, langkah pertama untuk legalitas bisnis yang aman dan terpercaya.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/20 aspect-[4/3] bg-slate-900">
              <div className="w-full h-full rounded-3xl overflow-hidden">
                <img 
                  src="/nib_hero.jpeg" 
                  alt="NIB Perorangan dan Badan" 
                  className="w-full h-full object-cover filter brightness-115 contrast-105 saturate-105 transition-all duration-300"
                />
              </div>
              <SubPageLegalityTriad page="nib" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12 mt-8">
          <div className="max-w-4xl mx-auto w-full">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/80 p-2">
              <img 
                src="/apakah_oss_rba_itu.webp" 
                alt="Apakah OSS RBA Itu" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900/90 p-8 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
              <h2 className="text-xl font-bold text-white mb-4">Pengertian OSS RBA</h2>
              <p className="text-slate-300 leading-relaxed">
                OSS RBA (Risk Based Approach) adalah sistem perizinan berusaha berdasarkan tingkat risiko kegiatan usaha, berbeda dari OSS 1.1, mempertimbangkan risiko dan skala usaha. Dasar hukumnya adalah Peraturan Pemerintah No. 5 Tahun 2021.
              </p>
            </div>
            <div className="bg-slate-900/90 p-8 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
              <h2 className="text-xl font-bold text-white mb-4">Perizinan Usaha Berbasis Risiko</h2>
              <p className="text-slate-300 leading-relaxed">
                Menentukan jenis perizinan berdasarkan tingkat risiko usaha. Usaha risiko rendah & menengah rendah diurus melalui OSS tanpa verifikasi eksternal, usaha risiko tinggi memerlukan verifikasi instansi terkait. Didasarkan KBLI 2020.
              </p>
            </div>
            <div className="bg-slate-900/90 p-8 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm">
              <h2 className="text-xl font-bold text-white mb-4">Pengertian NIB</h2>
              <p className="text-slate-300 leading-relaxed">
                NIB (Nomor Induk Berusaha) adalah identitas pelaku usaha yang diterbitkan oleh BKPM melalui sistem OSS, berfungsi sebagai tanda pengenal dan akses berbagai izin usaha. Dasar hukumnya PP No. 24 Tahun 2018.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 overflow-x-auto backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-white mb-8 text-center uppercase tracking-wide">Klasifikasi Tingkat Risiko</h2>
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="bg-blue-900 text-white font-bold p-4 text-left border border-slate-700 w-1/4 rounded-tl-xl">TINGKAT RISIKO</th>
                <th className="bg-blue-800 text-white font-bold p-4 text-left border border-slate-700 w-1/4">RISIKO RENDAH (R)</th>
                <th className="bg-blue-800 text-white font-bold p-4 text-left border border-slate-700 w-1/4">RISIKO MENENGAH RENDAH (MR)</th>
                <th className="bg-blue-800 text-white font-bold p-4 text-left border border-slate-700 w-1/4">RISIKO MENENGAH TINGGI (MT)</th>
                <th className="bg-blue-800 text-white font-bold p-4 text-left border border-slate-700 w-1/4 rounded-tr-xl">RISIKO TINGGI (T)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="bg-blue-950/80 text-blue-300 font-semibold p-4 align-top border border-slate-700 rounded-bl-xl">PERIZINAN BERUSAHA</td>
                <td className="p-4 align-top border border-slate-700 text-slate-200 bg-slate-950/40">
                  NOMOR INDUK BERUSAHA (NIB)
                </td>
                <td className="p-4 align-top border border-slate-700 text-slate-200 bg-slate-950/40">
                  <ol className="list-decimal pl-4 space-y-2">
                    <li>NOMOR INDUK BERUSAHA</li>
                    <li>SERTIFIKAT STANDAR (SS) BERUPA PERNYATAAN MANDIRI.</li>
                  </ol>
                </td>
                <td className="p-4 align-top border border-slate-700 text-slate-200 bg-slate-950/40">
                  <ol className="list-decimal pl-4 space-y-2">
                    <li>NOMOR INDUK BERUSAHA (NIB)</li>
                    <li>SERTIFIKAT STANDAR (SS) BERUPA PERNYATAAN MANDIRI YANG HARUS DIVERIFIKASI OLEH KEMENTRIAN / LEMBAGA / PEMERINTAH DAERAH</li>
                  </ol>
                </td>
                <td className="p-4 align-top border border-slate-700 text-slate-200 bg-slate-950/40 rounded-br-xl">
                  <ol className="list-decimal pl-4 space-y-2">
                    <li>NOMOR INDUK BERUSAHA (NIB)</li>
                    <li>IZIN YANG HARUS DISETUJUI OLEH KEMENTRIAN / LEMBAGA / PEMERINTAH DAERAH</li>
                    <li>SERTIFIKAT STANDAR (SS) JIKA DIBUTUHKAN</li>
                  </ol>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="flex flex-col gap-8 text-center">
           <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide leading-relaxed uppercase">
              Jasa NIB Perorangan
           </h2>
           <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-2 mb-4"></div>
           <div className="max-w-4xl mx-auto w-full">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/80 p-2">
              <img 
                src="/jasa_nib_perorangan.webp" 
                alt="Jasa NIB Perorangan" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Konsultasi NIB Sekarang <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function SertifikasiISO() {
  const [activeTab, setActiveTab] = useState<'kan' | 'internasional' | 'ims'>('kan');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const isoTypes = [
    {
      code: "ISO 9001:2015",
      title: "Sistem Manajemen Mutu (QMS)",
      desc: "Standar global yang paling banyak digunakan. Menjamin konsistensi kualitas produk dan layanan, kepuasan pelanggan, serta efisiensi operasional organisasi secara berkelanjutan.",
      icon: <Award className="w-6 h-6 text-[#f5c518]" />,
      benefits: ["Prasyarat utama tender pemerintah & swasta", "Meningkatkan kepuasan dan retensi pelanggan", "Standar operasional kerja (SOP) terdokumentasi rapi"]
    },
    {
      code: "ISO 14001:2015",
      title: "Sistem Manajemen Lingkungan (EMS)",
      desc: "Standar pengelolaan dampak lingkungan hidup dari aktivitas bisnis. Membantu perusahaan meminimalkan limbah, hemat energi, dan patuh terhadap regulasi AMDAL/KLHK.",
      icon: <Globe className="w-6 h-6 text-emerald-400" />,
      benefits: ["Kepatuhan terhadap undang-undang lingkungan hidup", "Efisiensi biaya dari penghematan energi & bahan baku", "Membangun citra brand ramah lingkungan (Green Business)"]
    },
    {
      code: "ISO 45001:2018",
      title: "Sistem Manajemen K3 (Keselamatan & Kesehatan Kerja)",
      desc: "Standar perlindungan keselamatan kerja bertaraf internasional (pengganti OHSAS 18001). Meminimalkan risiko kecelakaan kerja, penyakit akibat kerja, dan menciptakan lingkungan kerja yang aman.",
      icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
      benefits: ["Wajib untuk industri konstruksi, manufaktur, & migas", "Menurunkan potensi kecelakaan kerja (Zero Accident)", "Meningkatkan skor teknis dalam prakualifikasi tender PUPR"]
    },
    {
      code: "ISO 27001:2022",
      title: "Sistem Keamanan Informasi (ISMS)",
      desc: "Standar keamanan informasi, perlindungan data pribadi, dan mitigasi risiko siber. Sangat krusial untuk perusahaan teknologi, fintech, perbankan, vendor digital, dan pengelola data sensitif.",
      icon: <Shield className="w-6 h-6 text-cyan-400" />,
      benefits: ["Melindungi kerahasiaan & integritas data klien", "Mencegah kebocoran data siber dan sanksi UU PDP", "Menjadi syarat integrasi sistem enterprise & perbankan"]
    },
    {
      code: "ISO 37001:2016",
      title: "Sistem Manajemen Anti Penyuapan (SMAP)",
      desc: "Standar pencegahan, deteksi, dan penanganan tindakan korupsi, suap, serta gratifikasi. Diwajibkan oleh Kementerian BUMN dan regulasi kepatuhan korporasi di Indonesia.",
      icon: <BadgeCheck className="w-6 h-6 text-amber-400" />,
      benefits: ["Memenuhi instruksi kepatuhan BUMN & lembaga negara", "Melindungi dewan direksi & manajemen dari risiko pidana korporasi", "Menciptakan iklim bisnis berintegritas tinggi"]
    },
    {
      code: "ISO 22000:2018",
      title: "Sistem Keamanan Pangan (FSMS)",
      desc: "Standar keamanan pangan terpadu sepanjang rantai pasok (Farm to Fork) yang menggabungkan prinsip HACCP, GMP, dan sistem manajemen mutu untuk industri F&B dan katering.",
      icon: <Utensils className="w-6 h-6 text-rose-400" />,
      benefits: ["Jaminan keamanan pangan bagi konsumen & ritel modern", "Mempermudah izin edar ekspor produk makanan & minuman", "Mengintegrasikan audit higienitas dan HACCP"]
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Konsultasi & Gap Assessment",
      desc: "Tim konsultan Kasih Izin mengidentifikasi kesiapan dokumen, proses bisnis aktual, dan menentukan standar ISO serta akreditasi (KAN / IAF) yang paling tepat."
    },
    {
      step: "02",
      title: "Penyusunan Dokumen & SOP",
      desc: "Penyusunan Manual Mutu, Kebijakan Perusahaan, Prosedur Kerja Standar (SOP), Formulir Kerja, dan Matriks Manajemen Risiko yang disesuaikan dengan organisasi Anda."
    },
    {
      step: "03",
      title: "Pelatihan & Implementasi",
      desc: "Sosialisasi sistem kepada seluruh tim kerja serta pelatihan Audit Internal (Internal Auditor Training) agar personil perusahaan memahami standar kerja yang baru."
    },
    {
      step: "04",
      title: "Audit Sertifikasi (Stage 1 & 2)",
      desc: "Pendampingan penuh saat auditor independen dari Badan Sertifikasi resmi melakukan audit kecukupan dokumen (Stage 1) dan audit kesesuaian lapangan (Stage 2)."
    },
    {
      step: "05",
      title: "Penerbitan Sertifikat Resmi",
      desc: "Penerbitan Sertifikat ISO resmi berbarcode dan beregistrasi internasional yang dapat diverifikasi online secara transparan dan berkekuatan hukum penuh."
    }
  ];

  const faqs = [
    {
      q: "Apakah badan usaha baru atau skala UMKM bisa mengajukan Sertifikasi ISO?",
      a: "Tentu bisa! Semua bentuk badan usaha mulai dari PT Perorangan, CV, hingga PT Perseroan berhak mendapatkan sertifikasi ISO. Justru memiliki ISO sejak awal akan membuat bisnis Anda lebih cepat dipercaya oleh korporasi besar dan mudah menembus tender pemerintah."
    },
    {
      q: "Apa perbedaan mendasar antara Akreditasi KAN dan Akreditasi Internasional (IAF)?",
      a: "Akreditasi KAN (Komite Akreditasi Nasional) adalah lembaga akreditasi resmi di bawah naungan BSN Republik Indonesia, yang menjadi syarat wajib mutlak untuk tender kementerian/LPSE/BUMN di Indonesia. Sedangkan Akreditasi Internasional (IAF / IAS / JAS-ANZ / UKAS) memiliki pengakuan global multilateral yang sangat cocok untuk ekspor, proyek swasta, kemitraan PMA, dengan alur audit yang lebih efisien waktu."
    },
    {
      q: "Berapa lama proses pengurusan Sertifikasi ISO di Kasih Izin?",
      a: "Untuk Akreditasi Internasional umumnya memerlukan waktu 1 hingga 2 minggu. Untuk Akreditasi KAN memerlukan waktu 3 hingga 5 minggu tergantung kesiapan dokumen dan jadwal antrean auditor resmi. Kami menjamin pendampingan penuh hingga sertifikat terbit."
    },
    {
      q: "Berapa lama masa berlaku Sertifikat ISO?",
      a: "Sertifikat ISO berlaku selama 3 (tiga) tahun sejak tanggal diterbitkan. Setiap tahunnya akan diadakan audit pengawasan (Surveillance Audit) untuk memastikan standar manajemen tetap diterapkan secara konsisten."
    },
    {
      q: "Apa keuntungan mengambil Paket Integrasi IMS (ISO 9001, 14001, 45001)?",
      a: "Paket Integrasi IMS (Integrated Management System) menggabungkan Sistem Mutu, Lingkungan, dan K3 ke dalam satu pedoman kerja. Keuntungannya adalah penghematan biaya sertifikasi hingga 40%, waktu audit lebih singkat karena dilakukan serentak, dan dokumen perusahaan tidak menumpuk terpisah-pisah."
    }
  ];

  return (
    <div className="pt-36 sm:pt-40 md:pt-44 pb-24 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto min-h-screen text-slate-100 relative overflow-hidden">
      {/* Ambient Legal Background */}
      <LegalityWatermarkBackground />

      <div className="flex flex-col gap-16 md:gap-20 relative z-10">

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/80 border border-blue-700/50 text-[#f5c518] text-xs font-bold uppercase tracking-wider w-fit">
              <Award className="w-4 h-4 text-[#f5c518]" />
              <span>Standar Mutu Kelas Dunia & Akreditasi Resmi</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Sertifikasi ISO Perusahaan
            </h1>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full"></div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Tingkatkan kelas dan reputasi bisnis Anda dengan standar manajemen internasional. Kasih Izin menyediakan pendampingan profesional tuntas untuk sertifikasi ISO berakreditasi <strong>KAN (Komite Akreditasi Nasional)</strong> maupun <strong>Akreditasi Internasional (IAF)</strong> untuk memenangkan tender LPSE BUMN, kemitraan strategis, dan ekspansi pasar nasional maupun global.
            </p>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-blue-950/40 border border-blue-900/50">
                <CheckCircle2 className="w-5 h-5 text-[#f5c518] shrink-0" />
                <span className="text-xs font-semibold text-slate-200">100% Legal & Terverifikasi</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-blue-950/40 border border-blue-900/50">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200">Akreditasi KAN & IAF</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-blue-950/40 border border-blue-900/50 col-span-2 sm:col-span-1">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200">Proses Cepat & Terarah</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20ingin%20konsultasi%20layanan%20Sertifikasi%20ISO%20untuk%20perusahaan%20saya" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-2 font-bold text-base bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-8 py-4 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
              >
                Konsultasi ISO Gratis <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#kategori-akreditasi" 
                className="inline-flex items-center justify-center gap-2 font-semibold text-sm bg-slate-900 hover:bg-slate-800 text-white px-6 py-4 rounded-full border border-blue-400/30 transition-all hover:border-[#f5c518]"
              >
                Lihat Paket Akreditasi
              </a>
            </div>
          </div>

          {/* Banner Visual Display */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg mx-auto">
            <div className="relative rounded-3xl overflow-visible shadow-2xl border border-blue-500/30 bg-slate-900/90 p-2 group">
              <div className="rounded-2xl overflow-hidden relative">
                <img 
                  src="/Kasih_Izin_ISO.jpeg" 
                  alt="Sertifikasi ISO Kasih Izin" 
                  className="w-full h-auto max-h-[580px] object-contain mx-auto rounded-2xl filter brightness-115 contrast-105 saturate-105 transition-transform duration-500 group-hover:scale-[1.01]" 
                />
                <div className="absolute bottom-4 right-4 bg-[#08173e]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#f5c518]/40 text-[#f5c518] text-xs font-bold shadow-lg flex items-center gap-1.5 z-10">
                  <Sparkles className="w-3.5 h-3.5 text-[#f5c518]" /> Resmi Kasih Izin
                </div>
              </div>
              <SubPageLegalityTriad page="iso" />
            </div>
          </div>
        </div>

        {/* Section: Penjelasan & Manfaat Strategis */}
        <div className="bg-[#0a1945]/60 p-8 sm:p-12 rounded-3xl shadow-xl border border-blue-900/60 backdrop-blur-sm">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518]">NILAI STRATEGIS BISNIS</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Mengapa Perusahaan Anda Wajib Memiliki Sertifikat ISO?
            </h2>
            <div className="w-16 h-1 bg-[#f5c518] rounded-full mx-auto mt-4 mb-4"></div>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Sertifikasi ISO adalah tolok ukur universal yang membuktikan bahwa bisnis Anda dijalankan secara profesional, memiliki manajemen risiko yang matang, dan menjamin kepuasan pelanggan secara konsisten.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 text-[#f5c518] flex items-center justify-center font-bold mb-4">
                <FileCheck className="w-6 h-6 text-[#f5c518]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Tiket Lolos Tender LPSE & BUMN</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Hampir seluruh tender pengadaan barang/jasa instansi pemerintah, BUMN, dan korporasi swasta mewajibkan sertifikat ISO (khususnya 9001, 14001, dan 45001) sebagai syarat kelulusan administrasi & skor teknis.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 text-[#f5c518] flex items-center justify-center font-bold mb-4">
                <Award className="w-6 h-6 text-[#f5c518]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Kredibilitas & Kepercayaan Klien</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Mitra bisnis, investor, dan perbankan memiliki keyakinan penuh terhadap perusahaan yang telah tersertifikasi ISO karena proses kerja terbukti teruji dan bebas dari risiko malpraktik operasional.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 text-[#f5c518] flex items-center justify-center font-bold mb-4">
                <Layers className="w-6 h-6 text-[#f5c518]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">SOP Rapi & Efisiensi Biaya</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Standardisasi alur kerja memangkas pemborosan bahan baku, menekan angka produk cacat (zero defect), serta menciptakan budaya kerja yang terukur dan mudah didelegasikan kepada karyawan.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 text-[#f5c518] flex items-center justify-center font-bold mb-4">
                <ShieldCheck className="w-6 h-6 text-[#f5c518]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Kepatuhan Regulasi Pemerintah</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Memastikan usaha Anda taat hukum terhadap regulasi ketenagakerjaan (K3), undang-undang lingkungan hidup, maupun perlindungan konsumen di Indonesia.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 text-[#f5c518] flex items-center justify-center font-bold mb-4">
                <Globe className="w-6 h-6 text-[#f5c518]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Peluang Ekspor & Kemitraan Global</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Memudahkan penetrasi pasar internasional dan ekspor komoditas karena sertifikasi ISO diakui secara multilateral di lebih dari 160 negara anggota IAF.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 text-[#f5c518] flex items-center justify-center font-bold mb-4">
                <Briefcase className="w-6 h-6 text-[#f5c518]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Nilai Valuasi Bisnis Melonjak</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Perusahaan dengan sistem manajemen yang terstandarisasi memiliki nilai jual (brand equity) dan valuasi investasi yang jauh lebih tinggi di mata pemodal atau partner bisnis.
              </p>
            </div>
          </div>
        </div>

        {/* Section: Tab Interaktif Kategori Akreditasi */}
        <div id="kategori-akreditasi" className="flex flex-col gap-8 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518]">PILIHAN LENGKAP & FLEKSIBEL</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Kategori Akreditasi Sertifikasi ISO
            </h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-4 mb-4"></div>
            <p className="text-slate-300 text-sm sm:text-base">
              Pilih kategori akreditasi sesuai dengan tujuan spesifik perusahaan Anda: apakah untuk kualifikasi tender wajib pemerintah (KAN), ekspansi pasar swasta & ekspor (Internasional), atau paket hemat terintegrasi (IMS).
            </p>
          </div>

          {/* Tab Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 max-w-3xl mx-auto w-full">
            <button
              onClick={() => setActiveTab('kan')}
              className={`flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'kan'
                  ? 'bg-blue-600 text-white shadow-lg border border-blue-400'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#f5c518]" />
              <span>Akreditasi KAN (Nasional)</span>
            </button>

            <button
              onClick={() => setActiveTab('internasional')}
              className={`flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'internasional'
                  ? 'bg-blue-600 text-white shadow-lg border border-blue-400'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <Globe className="w-4 h-4 text-[#f5c518]" />
              <span>Akreditasi Internasional (IAF)</span>
            </button>

            <button
              onClick={() => setActiveTab('ims')}
              className={`flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'ims'
                  ? 'bg-blue-600 text-white shadow-lg border border-blue-400'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#f5c518]" />
              <span>Paket Integrasi IMS (3-in-1)</span>
            </button>
          </div>

          {/* Tab Content Display */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#0a1945]/70 border border-blue-900/70 shadow-2xl backdrop-blur-md">
            {activeTab === 'kan' && (
              <div className="flex flex-col gap-8 animate-in fade-in duration-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-blue-900/50">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-600 text-[#f5c518] text-xs font-bold uppercase mb-2">
                      Standar Tertinggi Indonesia • Resmi LPSE & BUMN
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Sertifikasi Akreditasi KAN (Komite Akreditasi Nasional)
                    </h3>
                  </div>
                  <div className="bg-slate-900/90 px-5 py-3 rounded-2xl border border-blue-500/30 text-right">
                    <span className="text-xs text-slate-400 block font-medium">Estimasi Durasi</span>
                    <span className="text-base font-bold text-[#f5c518]">3 - 5 Minggu</span>
                  </div>
                </div>

                <p className="text-base text-slate-300 leading-relaxed">
                  Diterbitkan oleh Badan Sertifikasi resmi yang terdaftar dan diakreditasi langsung oleh <strong>Komite Akreditasi Nasional (KAN) / BSN</strong>. Sertifikat ini merupakan <strong>syarat mutlak tanpa toleransi</strong> dalam pengadaan proyek pemerintah (Tender LPSE), Kementerian PU/ESDM/Perhubungan, BUMN karya, migas, serta instansi kedinasan di seluruh wilayah Indonesia.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                    <h4 className="text-base font-bold text-[#f5c518] mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#f5c518]" /> Fasilitas & Dokumen yang Didapat:
                    </h4>
                    <ul className="space-y-3 text-sm text-slate-200">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Dokumen Manual Mutu, Kebijakan, & SOP lengkap sesuai standar SNI ISO.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Pelatihan Audit Internal resmi & sertifikat kompetensi auditor internal tim Anda.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Pendampingan penuh saat Audit Stage 1 (Kecukupan) & Stage 2 (Implementasi).</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Sertifikat Asli Akreditasi KAN dengan nomor registrasi barcode resmi BSN/KAN.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                    <h4 className="text-base font-bold text-[#f5c518] mb-4 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#f5c518]" /> Sangat Cocok Untuk:
                    </h4>
                    <ul className="space-y-3 text-sm text-slate-200">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>Perusahaan Kontraktor Konstruksi & Konsultan Perencana (Tender LPSE/PUPR).</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>Vendor Penyedia Barang/Jasa Kementerian & Perusahaan BUMN/BUMD.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>Pabrikasi / Manufaktur skala menengah & besar dengan standar pengawasan ketat.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>Perusahaan yang menargetkan skor verifikasi 100% pada sistem e-Katalog LKPP.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 p-6 rounded-2xl border border-blue-500/20">
                  <div className="text-center sm:text-left">
                    <span className="text-xs text-slate-400 uppercase tracking-wider block">Solusi Resmi Kasih Izin</span>
                    <span className="text-lg font-bold text-white">Dapatkan Penawaran Paket Akreditasi KAN</span>
                  </div>
                  <a
                    href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20tertarik%20dengan%20Sertifikasi%20ISO%20Akreditasi%20KAN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold px-8 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                  >
                    Konsultasi KAN Sekarang <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {activeTab === 'internasional' && (
              <div className="flex flex-col gap-8 animate-in fade-in duration-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-blue-900/50">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-600 text-[#f5c518] text-xs font-bold uppercase mb-2">
                      Pengakuan Global • Cepat & Praktis
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Sertifikasi Akreditasi Internasional (IAF / Global)
                    </h3>
                  </div>
                  <div className="bg-slate-900/90 px-5 py-3 rounded-2xl border border-blue-500/30 text-right">
                    <span className="text-xs text-slate-400 block font-medium">Estimasi Durasi</span>
                    <span className="text-base font-bold text-[#f5c518]">1 - 2 Minggu</span>
                  </div>
                </div>

                <p className="text-base text-slate-300 leading-relaxed">
                  Diterbitkan oleh Badan Sertifikasi internasional anggota <strong>International Accreditation Forum (IAF)</strong> seperti IAS (Amerika), JAS-ANZ (Australia-Selandia Baru), UKAS (Inggris), atau badan akreditasi multilateral resmi lainnya. Sangat tepat bagi pelaku usaha yang memerlukan sertifikat ISO dengan proses yang <strong>cepat, fleksibel, biaya terjangkau</strong>, dan diakui secara global.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                    <h4 className="text-base font-bold text-[#f5c518] mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#f5c518]" /> Keunggulan Akreditasi Internasional:
                    </h4>
                    <ul className="space-y-3 text-sm text-slate-200">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Proses audit lebih cepat (1-2 minggu kerja hingga terbit).</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Nomor registrasi terdaftar di portal verifikasi internasional resmi (IAF CertSearch).</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Template SOP praktis yang langsung siap diaplikasikan di lapangan.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Sertifikat fisik resmi hardcopy elegan + e-certificate beresolusi tinggi.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                    <h4 className="text-base font-bold text-[#f5c518] mb-4 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-[#f5c518]" /> Sangat Cocok Untuk:
                    </h4>
                    <ul className="space-y-3 text-sm text-slate-200">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>Perusahaan Ekspor-Impor & perdagangan komoditas internasional.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>Vendor rekanan swasta nasional, korporasi PMA, & perusahaan multi-nasional.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>Start-up digital, fintech, IT vendor, dan agensi kreatif.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] mt-2 shrink-0"></span>
                        <span>UMKM & PT Perorangan yang ingin branding naik kelas dengan anggaran terukur.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 p-6 rounded-2xl border border-blue-500/20">
                  <div className="text-center sm:text-left">
                    <span className="text-xs text-slate-400 uppercase tracking-wider block">Solusi Cepat Kasih Izin</span>
                    <span className="text-lg font-bold text-white">Dapatkan Penawaran Akreditasi Internasional</span>
                  </div>
                  <a
                    href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20tertarik%20dengan%20Sertifikasi%20ISO%20Akreditasi%20Internasional"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold px-8 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                  >
                    Konsultasi IAF Sekarang <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {activeTab === 'ims' && (
              <div className="flex flex-col gap-8 animate-in fade-in duration-200">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-blue-900/50">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-600 text-[#f5c518] text-xs font-bold uppercase mb-2">
                      Paling Hemat • Solusi Terlengkap 3-in-1 QHSE
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Paket Integrasi IMS (ISO 9001 + 14001 + 45001)
                    </h3>
                  </div>
                  <div className="bg-slate-900/90 px-5 py-3 rounded-2xl border border-blue-500/30 text-right">
                    <span className="text-xs text-slate-400 block font-medium">Hemat Biaya Hingga</span>
                    <span className="text-base font-bold text-emerald-400">40% Diskon Bundling</span>
                  </div>
                </div>

                <p className="text-base text-slate-300 leading-relaxed">
                  <strong>Integrated Management System (IMS)</strong> adalah penggabungan 3 standar fundamental sekaligus: <strong>ISO 9001 (Mutu)</strong>, <strong>ISO 14001 (Lingkungan)</strong>, dan <strong>ISO 45001 (Keselamatan K3)</strong> ke dalam satu panduan kerja terpadu (QHSE). Anda mendapatkan 3 sertifikat resmi sekaligus dengan satu kali proses audit serentak.
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col gap-2">
                    <div className="text-xs font-bold text-[#f5c518] uppercase">Standar 1</div>
                    <div className="text-lg font-bold text-white">ISO 9001:2015</div>
                    <div className="text-xs text-slate-300">Menjamin konsistensi kualitas produksi, pengawasan delivery, dan kepuasan pemesan.</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col gap-2">
                    <div className="text-xs font-bold text-emerald-400 uppercase">Standar 2</div>
                    <div className="text-lg font-bold text-white">ISO 14001:2015</div>
                    <div className="text-xs text-slate-300">Pengelolaan limbah proyek, konservasi energi, dan audit dampak lingkungan hidup.</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col gap-2">
                    <div className="text-xs font-bold text-cyan-400 uppercase">Standar 3</div>
                    <div className="text-lg font-bold text-white">ISO 45001:2018</div>
                    <div className="text-xs text-slate-300">SOP proteksi keselamatan kerja, pencegahan bahaya lapangan, dan sertifikasi K3.</div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
                  <h4 className="text-base font-bold text-[#f5c518] mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#f5c518]" /> Benefit Bundling Terintegrasi:
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-200">
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Satu manual sistem kerja terpadu (dokumen tidak menumpuk dan tumpang tindih).</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Audit serentak menghemat waktu manajemen hingga 60%.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Memenuhi seluruh kualifikasi tender konstruksi kelas menengah dan besar.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Mendapatkan 3 sertifikat resmi sekaligus + plakat apresiasi manajemen mutu.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 p-6 rounded-2xl border border-blue-500/20">
                  <div className="text-center sm:text-left">
                    <span className="text-xs text-slate-400 uppercase tracking-wider block">Paket Rekomendasi Terfavorit</span>
                    <span className="text-lg font-bold text-white">Ambil Paket Integrasi IMS 3-in-1 QHSE</span>
                  </div>
                  <a
                    href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20tertarik%20dengan%20Paket%20Integrasi%20IMS%20(ISO%209001%20+%2014001%20+%2045001)"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold px-8 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                  >
                    Konsultasi Paket IMS <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section: Daftar Standar ISO Populer */}
        <div className="flex flex-col gap-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518]">SPESIFIKASI STANDAR</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Jenis Standar ISO yang Kami Layani
            </h2>
            <div className="w-20 h-1 bg-[#f5c518] rounded-full mx-auto mt-4 mb-4"></div>
            <p className="text-slate-300 text-sm sm:text-base">
              Kami melayani bimbingan dan sertifikasi untuk seluruh seri ISO terpopuler yang disesuaikan dengan bidang industri usaha Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isoTypes.map((item, idx) => (
              <div 
                key={idx} 
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f5c518] bg-blue-950 px-3 py-1 rounded-full border border-blue-900">
                      {item.code}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#f5c518] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="border-t border-slate-800/80 pt-4">
                  <span className="text-xs font-semibold text-slate-400 block mb-2">Benefit Spesifik:</span>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {item.benefits.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#f5c518] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Alur 5 Tahap Pengurusan ISO */}
        <div className="bg-[#0a1945]/60 p-8 sm:p-12 rounded-3xl shadow-xl border border-blue-900/60 backdrop-blur-sm">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518]">SOP SISTEMATIS</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Alur 5 Langkah Sertifikasi ISO Bersama Kasih Izin
            </h2>
            <div className="w-16 h-1 bg-[#f5c518] rounded-full mx-auto mt-4 mb-4"></div>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Kami mendampingi setiap tahapan secara komprehensif sehingga Anda tidak perlu khawatir menghadapi auditor eksternal.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {steps.map((st, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col gap-3 relative">
                <div className="text-3xl font-black text-blue-500/40">{st.step}</div>
                <h3 className="text-sm font-bold text-white">{st.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Pertanyaan Umum (FAQ) */}
        <div className="flex flex-col gap-6 max-w-3xl mx-auto w-full">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518]">KONSULTASI & JAWABAN</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
            <div className="w-16 h-1 bg-[#f5c518] rounded-full mx-auto mt-4 mb-4"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-[#f5c518] transition-colors focus:outline-none"
                >
                  <span className="text-sm sm:text-base flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#f5c518] shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${openFaq === idx ? 'rotate-180 text-[#f5c518]' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA Bar */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0d2258] via-[#08173e] to-slate-950 border border-blue-500/40 text-center flex flex-col items-center gap-6 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-blue-950 border border-blue-400/40 flex items-center justify-center text-[#f5c518] shadow-md">
            <Award className="w-7 h-7 text-[#f5c518]" />
          </div>
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Siap Menaikkan Kredibilitas Perusahaan Anda?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Diskusikan kebutuhan standar ISO usaha Anda dengan konsultan ahli Kasih Izin. Konsultasi awal tanpa dipungut biaya.
            </p>
          </div>
          <a 
            href="https://wa.me/6289526202232?text=Halo%20Kasih%20Izin,%20saya%20ingin%20konsultasi%20layanan%20Sertifikasi%20ISO%20untuk%20perusahaan%20saya" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center gap-2 font-bold text-base bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95"
          >
            Hubungi Konsultan ISO via WhatsApp <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function PenjelasanLegalitas() {
  const images = [
    "/gambar_1_rangkaian_1.jpeg",
    "/gambar_2_rangkaian_1.jpeg"
  ];
  const images2 = [
    "/gambar_1_rangkaian_2.jpeg",
    "/gambar_2_rangkaian_2.jpeg",
    "/gambar_3_rangkaian_2.jpeg",
    "/gambar_4_rangkaian_2.jpeg",
    "/gambar_5_rangkaian_2.jpeg",
    "/gambar_6_rangkaian_2.jpeg",
    "/gambar_7_rangkaian_2.jpeg"
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentIndex2, setCurrentIndex2] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext2 = () => {
    setCurrentIndex2((prevIndex) => (prevIndex === images2.length - 1 ? 0 : prevIndex + 1));
  };

  const handlePrev2 = () => {
    setCurrentIndex2((prevIndex) => (prevIndex === 0 ? images2.length - 1 : prevIndex - 1));
  };

  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-12 items-center text-center">
        
        <div className="flex flex-col gap-6 items-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Penjelasan Seputar Legalitas</h1>
          <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
          <p className="text-xl md:text-2xl font-semibold text-slate-300 leading-relaxed max-w-3xl">
            Apa Perbedaan PT PERSERO, PT PERORANGAN dan CV KOMANDITER?
          </p>
        </div>

        <div className="w-full max-w-2xl mx-auto mt-8 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/90 p-2 backdrop-blur-sm">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
              <img 
                src={images[currentIndex]} 
                alt={`Rangkaian Penjelasan ${currentIndex + 1}`} 
                className="w-full h-auto object-contain block"
              />
              
              {/* Navigation Overlays */}
              <button 
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-xl border border-slate-700 transition-all hover:scale-105 active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button 
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-xl border border-slate-700 transition-all hover:scale-105 active:scale-95"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={handlePrev}
                className="px-6 py-2.5 rounded-full border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <div className="px-6 py-2.5 bg-slate-800 rounded-full text-slate-200 font-bold tracking-wide shadow-inner border border-slate-700">
                {currentIndex + 1} / {images.length}
              </div>
              <button 
                onClick={handleNext}
                className="px-6 py-2.5 rounded-full border border-transparent bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold transition-colors flex items-center gap-2 shadow-md"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-6 items-center mt-16">
          <p className="text-xl md:text-2xl font-bold text-white leading-relaxed max-w-3xl uppercase">
            SEBERAPA PENTING AKTA PENDIRIAN?
          </p>
        </div>

        <div className="w-full max-w-2xl mx-auto mt-4 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/90 p-2 backdrop-blur-sm">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
              <img 
                src={images2[currentIndex2]} 
                alt={`Rangkaian Akta Pendirian ${currentIndex2 + 1}`} 
                className="w-full h-auto object-contain block"
              />
              
              {/* Navigation Overlays */}
              <button 
                onClick={handlePrev2}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-xl border border-slate-700 transition-all hover:scale-105 active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button 
                onClick={handleNext2}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-xl border border-slate-700 transition-all hover:scale-105 active:scale-95"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={handlePrev2}
                className="px-6 py-2.5 rounded-full border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <div className="px-6 py-2.5 bg-slate-800 rounded-full text-slate-200 font-bold tracking-wide shadow-inner border border-slate-700">
                {currentIndex2 + 1} / {images2.length}
              </div>
              <button 
                onClick={handleNext2}
                className="px-6 py-2.5 rounded-full border border-transparent bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold transition-colors flex items-center gap-2 shadow-md"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Konsultasi Legalitas Sekarang <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function PaketWebsitePerusahaan() {
  const images = [
    "/gambar_1_paket_perusahaan.jpeg",
    "/gambar_2_paket_perusahaan.jpeg",
    "/gambar_3_paket_perusahaan.jpeg",
    "/gambar_4_paket_perusahaan.jpeg",
    "/gambar_5_paket_perusahaan.jpeg"
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-12 items-center text-center">
        
        <div className="flex flex-col gap-6 items-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Paket Website Perusahaan</h1>
          <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-300 leading-relaxed max-w-3xl">
            Seberapa Pentingnya Website Untuk Usaha?
          </h2>
        </div>

        <div className="w-full max-w-4xl mx-auto bg-slate-900/90 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-800 backdrop-blur-sm text-left">
          <p className="text-lg text-slate-200 leading-relaxed mb-8">
            Iklan di website penting karena <span className="font-bold text-[#f5c518] bg-amber-400/10 border border-amber-400/20 px-2 py-1 rounded-md">dapat memperluas jangkauan pasar, meningkatkan penjualan, dan meningkatkan kredibilitas produk</span>.
          </p>
          
          <p className="text-lg text-white font-semibold mb-6">
            Berikut ini adalah beberapa manfaat iklan di website:
          </p>

          <ul className="flex flex-col gap-4 text-slate-300 leading-relaxed mb-12">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div><strong className="text-white">Jangkauan luas:</strong> Iklan di website dapat menjangkau audiens yang lebih luas, bahkan di luar negeri.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div><strong className="text-white">Target tepat:</strong> Iklan di website dapat menargetkan audiens yang tepat berdasarkan demografi, minat, dan perilaku.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div><strong className="text-white">Analisis performa:</strong> Iklan di website dapat melacak performa iklan secara rinci, termasuk statistik kunjungan.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div><strong className="text-white">Hemat biaya:</strong> Iklan di website dapat lebih hemat biaya daripada iklan di media cetak atau TV.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div><strong className="text-white">Kredibilitas:</strong> Website resmi yang profesional dapat membuat pelanggan potensial lebih percaya dan yakin dengan produk.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div><strong className="text-white">Mudah diakses:</strong> Website dapat diakses kapan saja dan di mana saja, sehingga pelanggan dapat membeli produk secara fleksibel.</div>
            </li>
          </ul>
          
          <p className="text-slate-300 leading-relaxed italic border-l-4 border-[#f5c518] pl-4 mb-12">
            Iklan di website juga dapat dipromosikan melalui marketplace.
          </p>
          
          <div className="w-full">
            <img 
              src="/paket_website_1.png" 
              alt="Paket Website Perusahaan" 
              className="w-full h-auto object-contain rounded-2xl shadow-xl border border-slate-800"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 items-center mt-12">
          <p className="text-xl md:text-2xl font-bold text-white leading-relaxed max-w-3xl uppercase">
            Berikut Paket Website Untuk Perusahaan :
          </p>
        </div>

        <div className="w-full max-w-2xl mx-auto mt-4 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/90 p-2 backdrop-blur-sm">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
              <img 
                src={images[currentIndex]} 
                alt={`Paket Website ${currentIndex + 1}`} 
                className="w-full h-auto object-contain block"
              />
              
              {/* Navigation Overlays */}
              <button 
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-xl border border-slate-700 transition-all hover:scale-105 active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button 
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-xl border border-slate-700 transition-all hover:scale-105 active:scale-95"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex items-center gap-4">
              <button 
                onClick={handlePrev}
                className="px-6 py-2.5 rounded-full border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <div className="px-6 py-2.5 bg-slate-800 rounded-full text-slate-200 font-bold tracking-wide shadow-inner border border-slate-700">
                {currentIndex + 1} / {images.length}
              </div>
              <button 
                onClick={handleNext}
                className="px-6 py-2.5 rounded-full border border-transparent bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold transition-colors flex items-center gap-2 shadow-md"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 items-center mt-12">
          <p className="text-xl md:text-2xl font-bold text-white leading-relaxed max-w-3xl uppercase text-center">
            Beberapa Portofolio Landing Page Kami
          </p>
        </div>

        <div className="w-full max-w-6xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <a href="https://skincare.webiz.my.id/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/90 p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-blue-500/50">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src="/portofolio_1.png" alt="Portofolio Skincare" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://mobilsuzuki.webiz.my.id/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/90 p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-blue-500/50">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src="/portofolio_2.png" alt="Portofolio Mobil Suzuki" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://webiz.my.id/jeans/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/90 p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-blue-500/50">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src="/portofolio_3.webp" alt="Portofolio Jeans" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://webiz.my.id/jamu/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/90 p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-blue-500/50">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src="/portofolio_4.png" alt="Portofolio Jamu" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://cicimarthantravel.com/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/90 p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-blue-500/50">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src="/portofolio_5.png" alt="Portofolio Travel" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://webiz.my.id/perum/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/90 p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-blue-500/50">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src="/portofolio_6.png" alt="Portofolio Perumahan" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://www.tokopapanbungabandung.com/" target="_blank" rel="noopener noreferrer" className="block group md:col-span-2 lg:col-span-1">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-800 bg-slate-900/90 p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-blue-500/50">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <img src="/portofolio_7.webp" alt="Portofolio Toko Papan Bunga" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
        </div>

        <div className="text-center mt-12">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-10 py-5 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95">
            Pesan Paket Website <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function KBLI2020() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-6xl mx-auto min-h-screen">
      <div className="flex flex-col gap-12 items-center text-center">
        
        <div className="flex flex-col gap-6 items-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">KBLI 2020</h1>
          <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
          <p className="text-xl md:text-2xl font-semibold text-slate-300 leading-relaxed max-w-3xl">
            Klasifikasi Baku Lapangan Usaha Indonesia (KBLI) Tahun 2020
          </p>
        </div>

        <div className="w-full h-[600px] md:h-[800px] rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/90 p-2 backdrop-blur-sm">
          <iframe 
            src="/kbli-2020.pdf" 
            title="KBLI 2020 PDF"
            className="w-full h-full rounded-xl border-none bg-slate-950"
          >
            <p>Your browser does not support PDFs. <a href="/kbli-2020.pdf" className="text-[#f5c518] underline">Download the PDF</a>.</p>
          </iframe>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-4">
          <a 
            href="/kbli-2020.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg w-full sm:w-auto"
          >
            <ExternalLink className="w-5 h-5" /> Buka di Tab Baru
          </a>
          <a 
            href="/kbli-2020.pdf" 
            download="KBLI_2020.pdf"
            className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-[#f5c518] hover:bg-[#eab308] text-slate-950 px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg w-full sm:w-auto"
          >
            <Download className="w-5 h-5" /> Unduh KBLI 2020
          </a>
        </div>

      </div>
    </div>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    nama: '',
    surel: '',
    telepon: '',
    pesan: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const scriptUrl = (import.meta as any).env?.VITE_GOOGLE_SHEET_URL || 'https://script.google.com/macros/s/AKfycbw7stJFtB5RWDTgGLmJrDs7s1uUUMN6Ow2HZsDr_qsm7V00rBI210XNQ0pLTkhQPqRP/exec';
      
      if (!scriptUrl) {
        console.warn('VITE_GOOGLE_SHEET_URL belum diatur. Menggunakan simulasi submit.');
        await new Promise(resolve => setTimeout(resolve, 1500));
        setStatus('success');
        setFormData({ nama: '', surel: '', telepon: '', pesan: '' });
        return;
      }

      const data = new FormData();
      data.append('Nama', formData.nama);
      data.append('Surel', formData.surel);
      data.append('Telepon', formData.telepon);
      data.append('Pesan', formData.pesan);

      await fetch(scriptUrl, {
        method: 'POST',
        body: data,
        mode: 'no-cors'
      });

      setStatus('success');
      setFormData({ nama: '', surel: '', telepon: '', pesan: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  return (
    <div className="pt-32 pb-24 px-8 max-w-6xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16 items-center">
        
        <div className="flex flex-col gap-8 items-center text-center max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white">Contact</h1>
          
          <p className="text-xl text-slate-300 leading-relaxed">
            Apakah anda ingin mengurus pendirian usaha, perizinan, HAKI perusahaan anda? isi formulir di bawah ini dan kami akan segera menghubungi Anda.
          </p>
          
          <p className="text-xl text-slate-300 leading-relaxed">
            Tidak suka menunggu? WHATSAPP kami saja dengan menekan Nomer Admin di sebelah kiri bawah layar anda. Kami akan senang untuk berbicara dengan Anda.
          </p>
        </div>

        <div className="w-full grid md:grid-cols-2 gap-16 mt-8">
          
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">Office</h2>
            <div className="flex flex-col gap-2 text-lg text-slate-300">
              <p>Jl.Kubang Mas III</p>
              <p>Cipagalo, Kecamatan Bojongsoang</p>
              <p>City, Bandung 40287</p>
              <p>Indonesia</p>
              <a href="mailto:kasihizinaja@gmail.com" className="text-[#f5c518] hover:text-[#eab308] transition-colors underline underline-offset-4 decoration-amber-400/50">kasihizinaja@gmail.com</a>
              <a href="https://wa.me/6289526202232" className="text-[#f5c518] hover:text-[#eab308] transition-colors underline underline-offset-4 decoration-amber-400/50">0895 2620 2232</a>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">Send Us<br/>a<br/>Message</h2>
            
            {status === 'success' ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-8 flex flex-col items-center text-center gap-4 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-2 border border-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Pesan Terkirim!</h3>
                <p className="text-lg text-slate-300">Terima kasih telah menghubungi kami. Tim kami akan segera merespons pesan Anda.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-4 px-6 py-3 bg-[#f5c518] text-slate-950 font-bold rounded-full hover:bg-[#eab308] transition-colors"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-6 w-full relative" onSubmit={handleSubmit}>
                {status === 'error' && (
                  <div className="bg-red-950/60 text-red-400 p-4 rounded-xl text-sm border border-red-500/40">
                    Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.
                  </div>
                )}
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="nama" className="font-bold text-white">Nama <span className="text-slate-400 font-normal text-sm">(wajib)</span></label>
                  <input 
                    type="text" 
                    id="nama" 
                    value={formData.nama}
                    onChange={handleChange}
                    className="w-full border border-slate-700 bg-slate-900/90 py-3.5 px-4 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f5c518] focus:bg-slate-900 transition-colors disabled:opacity-50"
                    required
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="surel" className="font-bold text-white">Surel <span className="text-slate-400 font-normal text-sm">(wajib)</span></label>
                  <input 
                    type="email" 
                    id="surel" 
                    value={formData.surel}
                    onChange={handleChange}
                    className="w-full border border-slate-700 bg-slate-900/90 py-3.5 px-4 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f5c518] focus:bg-slate-900 transition-colors disabled:opacity-50"
                    required
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="telepon" className="font-bold text-white">Nomor Telepon</label>
                  <input 
                    type="tel" 
                    id="telepon" 
                    value={formData.telepon}
                    onChange={handleChange}
                    className="w-full border border-slate-700 bg-slate-900/90 py-3.5 px-4 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f5c518] focus:bg-slate-900 transition-colors disabled:opacity-50"
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="pesan" className="font-bold text-white">Tulis Pertanyaan / Komentar</label>
                  <textarea 
                    id="pesan" 
                    rows={5}
                    value={formData.pesan}
                    onChange={handleChange}
                    className="w-full border border-slate-700 bg-slate-900/90 p-4 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f5c518] focus:bg-slate-900 transition-colors resize-y disabled:opacity-50"
                    disabled={status === 'submitting'}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 py-4 mt-2 bg-[#f5c518] hover:bg-[#eab308] text-slate-950 font-bold rounded-full transition-all shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                      Mengirim...
                    </>
                  ) : (
                    'Kirim Pesan'
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#061028] border-t border-blue-950/80 pt-20 pb-12 text-slate-300">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-2">
              <img 
                src="/Logo_Kasih_Izin.jpg" 
                alt="Kasih Izin" 
                className="w-10 h-10 rounded-full object-contain bg-white p-0.5 border border-amber-400/50 shadow"
              />
              <span className="text-white font-extrabold text-xl tracking-wider uppercase">KASIH IZIN</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mt-1">
              Biro jasa legalitas usaha terpercaya bagian dari PT. JURAGAN DUA ENAM, melayani pendirian badan usaha dan perizinan legal di Jawa Barat dan seluruh Indonesia.
            </p>
            <p className="text-lg font-bold text-[#f5c518] mt-2">0895 2620 2232</p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-white mb-2 tracking-wide uppercase text-sm">Layanan Perizinan</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-400">
              <li><Link to="/pt-perseorangan" className="hover:text-[#f5c518] transition-colors">PT Perseorangan</Link></li>
              <li><Link to="/pt-perseroan" className="hover:text-[#f5c518] transition-colors">PT Perseroan Terbatas</Link></li>
              <li><Link to="/cv-komanditer" className="hover:text-[#f5c518] transition-colors">CV Komanditer</Link></li>
              <li><Link to="/pendirian-yayasan" className="hover:text-[#f5c518] transition-colors">Pendirian Yayasan</Link></li>
              <li><Link to="/spp-irt" className="hover:text-[#f5c518] transition-colors">SPP-IRT</Link></li>
              <li><Link to="/pendaftaran-merek-haki" className="hover:text-[#f5c518] transition-colors">Pendaftaran Merek HAKI</Link></li>
              <li><Link to="/nib" className="hover:text-[#f5c518] transition-colors">NIB & OSS RBA</Link></li>
              <li><Link to="/sertifikasi-iso" className="hover:text-[#f5c518] transition-colors">Sertifikasi ISO</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-white mb-2 tracking-wide uppercase text-sm">Sosial Media & Kontak</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-400">
              <li><a href="https://www.instagram.com/kasihizin.official/" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5c518] transition-colors">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@kasihizin.id" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5c518] transition-colors">TikTok</a></li>
              <li><Link to="/contact" className="hover:text-[#f5c518] transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-950/80 pt-8 flex flex-col items-center justify-center text-center">
          <p className="text-sm font-medium text-slate-400">
            &copy; {new Date().getFullYear()} Kasih Izin (PT. JURAGAN DUA ENAM). Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
