import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  FileCheck2, 
  Scale, 
  CheckCircle2, 
  BadgeCheck, 
  Sparkles,
  Lock,
  Stamp,
  Building2,
  FileText,
  Landmark,
  ShieldAlert,
  Check
} from 'lucide-react';

/**
 * Ambient background watermarks & subtle legal mesh patterns.
 * Provides rich legal depth without visual clutter or color clashing.
 */
export function LegalityWatermarkBackground({
  variant = 'default',
  className = ''
}: {
  variant?: 'default' | 'gold' | 'blue' | 'emerald';
  className?: string;
}) {
  return (
    <div 
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* Subtle radial ambient glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-[#f5c518]/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-emerald-600/12 rounded-full blur-3xl" />

      {/* Ambient Legal Scales & Guilloché Watermark (Top Right) */}
      <div className="absolute top-10 right-6 md:right-16 opacity-[0.07] dark:opacity-[0.11] text-white animate-ambient-drift">
        <svg width="240" height="240" viewBox="0 0 200 200" fill="none" stroke="currentColor">
          {/* Guilloché security circles */}
          <circle cx="100" cy="100" r="92" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="78" strokeWidth="0.75" />
          <circle cx="100" cy="100" r="64" strokeWidth="1" strokeDasharray="2 4" />
          <circle cx="100" cy="100" r="50" strokeWidth="0.5" />
          {/* Scales of Justice Icon */}
          <path d="M100 35 V155 M65 65 L100 55 L135 65" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 100 C50 115 80 115 80 100 Z M120 100 C120 115 150 115 150 100 Z" strokeWidth="2" />
          <path d="M65 65 L50 100 M65 65 L80 100 M135 65 L120 100 M135 65 L150 100" strokeWidth="1.5" />
          <path d="M80 165 H120 M90 155 H110" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Official Circular Stamp Watermark (Bottom Left) */}
      <div className="absolute -bottom-10 -left-10 md:left-8 opacity-[0.06] dark:opacity-[0.10] text-[#f5c518] animate-ambient-drift-reverse">
        <svg width="250" height="250" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="2" strokeDasharray="6 3" />
          <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="100" r="45" stroke="currentColor" strokeWidth="2" />
          <path d="M100 25 L103 33 L112 34 L105 40 L107 48 L100 44 L93 48 L95 40 L88 34 L97 33 Z" fill="currentColor" />
          <path d="M100 155 L103 163 L112 164 L105 170 L107 178 L100 174 L93 178 L95 170 L88 164 L97 163 Z" fill="currentColor" />
          <text 
            x="100" 
            y="95" 
            textAnchor="middle" 
            fill="currentColor" 
            fontSize="11" 
            fontWeight="bold" 
            letterSpacing="2"
          >
            KASIH IZIN
          </text>
          <text 
            x="100" 
            y="112" 
            textAnchor="middle" 
            fill="currentColor" 
            fontSize="9" 
            fontWeight="bold" 
            letterSpacing="1.5"
          >
            TERVERIFIKASI
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Formal Official Institution Badge:
 * Clean, professional government/legal authority badge with golden accents and live status.
 */
export function InstitutionBadge({
  institution = "Kemenkumham RI",
  title = "AHU Online Terdaftar",
  code = "SK Resmi RI",
  theme = "gold",
  icon = "shield",
  position = "inline",
  className = ""
}: {
  institution?: string;
  title?: string;
  code?: string;
  theme?: "gold" | "emerald" | "blue" | "amber";
  icon?: "shield" | "seal" | "award" | "building" | "scale" | "file";
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "inline";
  className?: string;
}) {
  const positionClasses = {
    "top-right": "absolute -top-3 -right-2 sm:-top-5 sm:-right-4 md:-top-5 md:-right-5",
    "top-left": "absolute -top-3 -left-2 sm:-top-5 sm:-left-4 md:-top-5 md:-left-5",
    "bottom-right": "absolute -bottom-3 -right-2 sm:-bottom-5 sm:-right-4 md:-bottom-5 md:-right-5",
    "bottom-left": "absolute -bottom-3 -left-2 sm:-bottom-5 sm:-left-4 md:-bottom-5 md:-left-5",
    "inline": "relative"
  }[position];

  const themeConfig = {
    gold: {
      border: "border-[#f5c518]/50 hover:border-[#f5c518]",
      glow: "animate-pulse-subtle-glow",
      textAccent: "text-[#f5c518]",
      iconBg: "bg-gradient-to-br from-amber-400/25 to-[#f5c518]/15 border-[#f5c518]/50 text-[#f5c518]",
      indicator: "bg-[#f5c518]"
    },
    emerald: {
      border: "border-emerald-500/50 hover:border-emerald-400",
      glow: "animate-pulse-shield-glow",
      textAccent: "text-emerald-400",
      iconBg: "bg-gradient-to-br from-emerald-500/25 to-teal-500/15 border-emerald-400/50 text-emerald-400",
      indicator: "bg-emerald-400"
    },
    blue: {
      border: "border-blue-500/50 hover:border-blue-400",
      glow: "animate-pulse-subtle-glow",
      textAccent: "text-blue-400",
      iconBg: "bg-gradient-to-br from-blue-500/25 to-indigo-500/15 border-blue-400/50 text-blue-300",
      indicator: "bg-blue-400"
    },
    amber: {
      border: "border-amber-500/50 hover:border-amber-400",
      glow: "animate-pulse-subtle-glow",
      textAccent: "text-amber-300",
      iconBg: "bg-gradient-to-br from-amber-500/25 to-orange-500/15 border-amber-400/50 text-amber-400",
      indicator: "bg-amber-400"
    }
  }[theme];

  const IconComp = {
    shield: ShieldCheck,
    seal: Award,
    award: BadgeCheck,
    building: Landmark,
    scale: Scale,
    file: FileCheck2
  }[icon];

  return (
    <div className={`z-20 transition-all duration-300 hover:scale-105 select-none ${positionClasses} ${className}`}>
      <div className={`relative group overflow-hidden bg-slate-950/95 backdrop-blur-md border ${themeConfig.border} ${themeConfig.glow} rounded-2xl p-2.5 sm:p-3 shadow-2xl flex items-center gap-2.5 sm:gap-3 text-left w-full h-full`}>
        {/* Shimmer sweep effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
        </div>

        {/* Institution Emblem / Icon Container */}
        <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center shadow-inner ${themeConfig.iconBg}`}>
          <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>

        {/* Details */}
        <div className="flex flex-col pr-1 sm:pr-2">
          <div className="flex items-center gap-1.5">
            <span className={`text-[9px] sm:text-[10px] font-black uppercase tracking-wider ${themeConfig.textAccent}`}>
              {institution}
            </span>
            <span className={`w-1.5 h-1.5 rounded-full ${themeConfig.indicator} animate-ping inline-block`} />
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-white tracking-tight leading-tight">
            {title}
          </span>
          <span className="text-[8px] sm:text-[9px] font-medium text-slate-300 leading-tight">
            {code}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Verified Legal Shield Badge: Floating gently on images
 */
export function VerifiedShieldBadge({
  title = "Legalitas Terverifikasi",
  subtitle = "100% Sah Kemenkumham & OSS",
  position = "top-right",
  className = ""
}: {
  title?: string;
  subtitle?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "inline";
  className?: string;
}) {
  const positionClasses = {
    "top-right": "absolute -top-3 -right-2 sm:-top-5 sm:-right-4 md:-top-5 md:-right-5",
    "top-left": "absolute -top-3 -left-2 sm:-top-5 sm:-left-4 md:-top-5 md:-left-5",
    "bottom-right": "absolute -bottom-3 -right-2 sm:-bottom-5 sm:-right-4 md:-bottom-5 md:-right-5",
    "bottom-left": "absolute -bottom-3 -left-2 sm:-bottom-5 sm:-left-4 md:-bottom-5 md:-left-5",
    "inline": "relative"
  }[position];

  return (
    <div
      className={`z-20 transition-transform duration-300 hover:scale-105 select-none ${positionClasses} ${className}`}
    >
      <div className="relative group overflow-hidden bg-slate-950/95 backdrop-blur-md border border-emerald-500/40 rounded-2xl p-2.5 sm:p-3 shadow-xl animate-float-gentle animate-pulse-shield-glow flex items-center gap-2.5 sm:gap-3 text-left">
        {/* Shimmer sweep effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
        </div>

        {/* Shield Icon container */}
        <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-500/25 to-teal-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-inner">
          <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
        </div>

        {/* Content */}
        <div className="flex flex-col pr-1 sm:pr-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] sm:text-xs font-bold text-white tracking-wide">
              {title}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
          </div>
          <span className="text-[9px] sm:text-[10px] font-medium text-emerald-300/90 leading-tight">
            {subtitle}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Golden Official Seal / Stamp Badge: Soft rotating notched border with gold glow
 */
export function GoldenSealBadge({
  title = "JAMINAN IZIN TUNTAS",
  subtitle = "Garansi Regulasi RI",
  position = "bottom-left",
  className = ""
}: {
  title?: string;
  subtitle?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "inline";
  className?: string;
}) {
  const positionClasses = {
    "top-right": "absolute -top-3 -right-2 sm:-top-5 sm:-right-4 md:-top-5 md:-right-5",
    "top-left": "absolute -top-3 -left-2 sm:-top-5 sm:-left-4 md:-top-5 md:-left-5",
    "bottom-right": "absolute -bottom-3 -right-2 sm:-bottom-5 sm:-right-4 md:-bottom-5 md:-right-5",
    "bottom-left": "absolute -bottom-3 -left-2 sm:-bottom-5 sm:-left-4 md:-bottom-5 md:-left-5",
    "inline": "relative"
  }[position];

  return (
    <div
      className={`z-20 transition-transform duration-300 hover:scale-105 select-none ${positionClasses} ${className}`}
    >
      <div className="relative group overflow-hidden bg-slate-950/95 backdrop-blur-md border border-[#f5c518]/50 rounded-2xl p-2.5 sm:p-3 shadow-2xl animate-float-reverse animate-pulse-subtle-glow flex items-center gap-2.5 sm:gap-3 text-left w-full h-full">
        {/* Shimmer effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#f5c518]/15 to-transparent animate-shimmer" />
        </div>

        {/* Circular Gold Wax Seal with slow rotating ring */}
        <div className="relative flex-shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-amber-400/25 via-[#f5c518]/20 to-amber-600/30 border border-[#f5c518]/60 flex items-center justify-center shadow-inner">
          <div className="absolute inset-0 flex items-center justify-center animate-spin-seal opacity-70">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#f5c518]/60">
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 4" fill="none" />
            </svg>
          </div>
          <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#f5c518] relative z-10" />
        </div>

        {/* Content */}
        <div className="flex flex-col pr-1 sm:pr-2">
          <div className="flex items-center gap-1">
            <span className="text-[10px] sm:text-[11px] font-black text-[#f5c518] tracking-wider uppercase">
              {title}
            </span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-semibold text-slate-200 leading-tight">
            {subtitle}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Dedicated Legal Document / Official Accreditation Ribbon
 */
export function LegalRibbonBadge({
  label = "OSS RBA TERINTEGRASI",
  sublabel = "Izin Operasional & Komersial Sah",
  icon = "file",
  className = ""
}: {
  label?: string;
  sublabel?: string;
  icon?: "file" | "scale" | "lock" | "check";
  className?: string;
}) {
  const IconComponent = {
    file: FileCheck2,
    scale: Scale,
    lock: Lock,
    check: BadgeCheck
  }[icon];

  return (
    <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-blue-950/80 backdrop-blur-md border border-blue-500/40 text-white shadow-lg animate-float-gentle ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300">
        <IconComponent className="w-3.5 h-3.5" />
      </div>
      <div className="flex flex-col text-left">
        <span className="text-[10px] sm:text-xs font-bold text-blue-100 tracking-wide">
          {label}
        </span>
        <span className="text-[8px] sm:text-[9px] text-blue-300 font-medium">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

/**
 * Hero Banner 4-Corner Badges for Home Main Banner:
 * Placed neatly on the 4 corners of the main hero banner (without covering text/faces)
 */
export function HomeBannerCornerBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 ${className}`}>
      {/* 1. Kemenkumham RI: Perisai Verifikasi */}
      <InstitutionBadge
        institution="Kemenkumham RI"
        title="AHU Online Terdaftar"
        code="SK Menteri Hukum & HAM RI"
        theme="blue"
        icon="shield"
        position="inline"
        className="w-full animate-float-gentle"
      />

      {/* 2. OSS RBA: Kementerian Investasi / BKPM */}
      <InstitutionBadge
        institution="OSS - RBA RI"
        title="Sistem Perizinan Berusaha"
        code="BKPM / Investasi RI"
        theme="emerald"
        icon="building"
        position="inline"
        className="w-full animate-float-reverse"
      />

      {/* 3. DJKI Kemenkumham: Merek & Hak Cipta */}
      <InstitutionBadge
        institution="DJKI Kemenkumham"
        title="HAKI & Merek Terlindungi"
        code="Sertifikat Kepemilikan Sah"
        theme="gold"
        icon="award"
        position="inline"
        className="w-full animate-float-gentle"
      />

      {/* 4. Jaminan Izin Tuntas: Garansi Regulasi RI */}
      <GoldenSealBadge
        title="JAMINAN IZIN TUNTAS"
        subtitle="100% Sah Sesuai Regulasi RI"
        position="inline"
        className="w-full animate-float-reverse"
      />
    </div>
  );
}

/**
 * Triad of at least 3 Contextual Legality Badges for Sub-Landing Pages:
 * Replaces old 2-badge sets with 3 distinct badges tailored to each page's legal domain.
 */
export function SubPageLegalityTriad({
  page
}: {
  page: 
    | 'pt-perseroan' 
    | 'pt-perseorangan' 
    | 'cv' 
    | 'yayasan' 
    | 'sppirt' 
    | 'merek' 
    | 'nib' 
    | 'iso';
}) {
  switch (page) {
    case 'pt-perseroan':
      return (
        <>
          {/* Badge 1: Kemenkumham AHU */}
          <InstitutionBadge
            institution="Kemenkumham RI"
            title="Pengesahan Badan Hukum PT"
            code="SK Menteri Terbit Resmi"
            theme="blue"
            icon="building"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Notaris & OSS */}
          <GoldenSealBadge
            title="AKTA NOTARIS & OSS RBA"
            subtitle="Izin Komersial Aktif Penuh"
            position="bottom-left"
          />
          {/* Badge 3: Ditjen Pajak */}
          <InstitutionBadge
            institution="Ditjen Pajak RI"
            title="NPWP Badan & Status PKP"
            code="Kepatuhan Fiskal Terdaftar"
            theme="gold"
            icon="file"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    case 'pt-perseorangan':
      return (
        <>
          {/* Badge 1: Sertifikat AHU Perorangan */}
          <InstitutionBadge
            institution="AHU Perorangan"
            title="Sertifikat PT Mandiri Sah"
            code="Pendirian Tanpa Akta Notaris"
            theme="emerald"
            icon="shield"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Emas Perlindungan Aset */}
          <GoldenSealBadge
            title="PISAH HARTA PRIBADI"
            subtitle="Kepemilikan Sah 1 Pendiri"
            position="bottom-left"
          />
          {/* Badge 3: OSS RBA Berbasis Risiko */}
          <InstitutionBadge
            institution="Kementerian Investasi"
            title="NIB OSS RBA Langsung Aktif"
            code="Izin Edar & Usaha Mandiri"
            theme="gold"
            icon="award"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    case 'cv':
      return (
        <>
          {/* Badge 1: Pengesahan CV Kemenkumham */}
          <InstitutionBadge
            institution="Pengesahan AHU"
            title="CV Komanditer Resmi RI"
            code="Terdaftar di Kemenkumham"
            theme="blue"
            icon="building"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Fleksibilitas Modal */}
          <GoldenSealBadge
            title="STRUKTUR PERMODALAN"
            subtitle="Bebas Ketentuan Modal Minimal"
            position="bottom-left"
          />
          {/* Badge 3: NIB & SIUP Operasional */}
          <InstitutionBadge
            institution="OSS RBA Terpadu"
            title="NIB & Izin Operasional Sah"
            code="Standar KBLI 2020 Aktif"
            theme="emerald"
            icon="file"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    case 'yayasan':
      return (
        <>
          {/* Badge 1: Kemenkumham Badan Hukum Yayasan */}
          <InstitutionBadge
            institution="Kemenkumham RI"
            title="Badan Hukum Yayasan Sah"
            code="Akta Notaris Sosial Resmi"
            theme="blue"
            icon="scale"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Lembaga Nirlaba */}
          <GoldenSealBadge
            title="LEMBAGA AMAL & SOSIAL"
            subtitle="Kepercayaan Donatur & Publik"
            position="bottom-left"
          />
          {/* Badge 3: NPWP & Izin Dinas Sosial */}
          <InstitutionBadge
            institution="Kemensos & Kemenag"
            title="Izin Operasional Lembaga"
            code="Terakreditasi Transparan"
            theme="gold"
            icon="award"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    case 'sppirt':
      return (
        <>
          {/* Badge 1: Dinas Kesehatan P-IRT */}
          <InstitutionBadge
            institution="Dinas Kesehatan RI"
            title="Sertifikat Produksi Pangan"
            code="SPP-IRT Terbit Terverifikasi"
            theme="emerald"
            icon="shield"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Standar Higienis */}
          <GoldenSealBadge
            title="STANDAR HIGIENIS MUTU"
            subtitle="Keamanan Konsumsi Pangan"
            position="bottom-left"
          />
          {/* Badge 3: BPOM Terintegrasi */}
          <InstitutionBadge
            institution="BPOM RI Mitra"
            title="Siap Tembus Retail Modern"
            code="Supermarket & Ekspor Pangan"
            theme="gold"
            icon="award"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    case 'merek':
      return (
        <>
          {/* Badge 1: DJKI Kemenkumham RI */}
          <InstitutionBadge
            institution="DJKI Kemenkumham"
            title="Sertifikat Hak Merek Sah"
            code="Perlindungan Hak Cipta RI"
            theme="gold"
            icon="shield"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Anti Plagiarisme */}
          <GoldenSealBadge
            title="HAK EKSKLUSIF BRAND"
            subtitle="Perlindungan Hukum 10 Tahun"
            position="bottom-left"
          />
          {/* Badge 3: WIPO Nice Classification */}
          <InstitutionBadge
            institution="WIPO Standard"
            title="Kelas Merek Terdaftar"
            code="Validasi Database DJKI Nasional"
            theme="blue"
            icon="award"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    case 'nib':
      return (
        <>
          {/* Badge 1: OSS RBA Investasi */}
          <InstitutionBadge
            institution="Kementerian Investasi"
            title="NIB OSS RBA Aktif Efektif"
            code="Identitas Tunggal Pelaku Usaha"
            theme="emerald"
            icon="building"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Izin Berbasis Risiko */}
          <GoldenSealBadge
            title="IZIN BERBASIS RISIKO"
            subtitle="Standar KBLI 2020 Terverifikasi"
            position="bottom-left"
          />
          {/* Badge 3: Izin Komersial Otomatis */}
          <InstitutionBadge
            institution="Sistem Terpadu OSS"
            title="Izin Operasional & Komersial"
            code="Sah untuk Tender & Kerjasama"
            theme="blue"
            icon="file"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    case 'iso':
      return (
        <>
          {/* Badge 1: Komite Akreditasi Nasional */}
          <InstitutionBadge
            institution="KAN Akreditasi"
            title="ISO 9001, 14001, 27001"
            code="Syarat Wajib LPSE BUMN RI"
            theme="gold"
            icon="award"
            position="top-right"
            className="animate-float-gentle"
          />
          {/* Badge 2: Stempel Standar Internasional */}
          <GoldenSealBadge
            title="STANDAR KELAS DUNIA"
            subtitle="Garansi Audit & Lulus Cepat"
            position="bottom-left"
          />
          {/* Badge 3: IAF Multilateral Recognition */}
          <InstitutionBadge
            institution="IAF Global"
            title="Pengakuan Pasar Internasional"
            code="Standar Ekspor & Tender Global"
            theme="blue"
            icon="shield"
            position="bottom-right"
            className="hidden sm:flex animate-float-reverse"
          />
        </>
      );

    default:
      return null;
  }
}

/**
 * Backward compatibility alias
 */
export const PageHeroLegalityAccents = SubPageLegalityTriad;
