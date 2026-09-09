/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowRight, Building2, Building, BookOpen, Utensils, Shield, FileText, CheckCircle2, ChevronLeft, ChevronRight, Download, ExternalLink, Star, ZoomIn, X } from 'lucide-react';
import PillNav from './components/PillNav';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';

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

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="bg-slate-50/50 min-h-screen font-sans text-slate-800 antialiased selection:bg-blue-600 selection:text-white flex flex-col">
        <div className="fixed top-6 w-full z-50 flex justify-center px-4">
          <PillNav
            logo="/Logo_Kasih_Izin.jpg"
            logoAlt="Kasih Izin"
            items={[
              { label: 'About', href: '/about' },
              { 
                label: 'Layanan Izin', 
                href: '#',
                subItems: [
                  { label: 'PT. Perseorangan', href: '/pt-perseorangan' },
                  { label: 'PT. Perseroan', href: '/pt-perseroan' },
                  { label: 'CV Komanditer', href: '/cv-komanditer' },
                  { label: 'Pendirian Yayasan', href: '/pendirian-yayasan' },
                  { label: 'SPP-IRT', href: '/spp-irt' },
                  { label: 'Pendaftaran Merek HAKI', href: '/pendaftaran-merek-haki' },
                  { label: 'NIB Perorangan & Badan', href: '/nib' }
                ]
              },
              { label: 'PENJELASAN SEPUTAR LEGALITAS', href: '/penjelasan-seputar-legalitas' },
              { label: 'Testimoni', href: '/#testimoni' },
              { label: 'Paket Website Perusahaan', href: '/paket-website-perusahaan' },
              { label: 'KBLI 2020', href: '/kbli-2020' },
              { label: 'Contact', href: '/contact' }
            ]}
            baseColor="#ffffff"
            pillColor="#2563eb"
            hoveredPillTextColor="#2563eb"
            pillTextColor="#ffffff"
          />
        </div>
        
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
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">PT. Perseroan</h1>
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Membangun entitas bisnis formal dengan kredibilitas tinggi, memberikan kepercayaan lebih kepada mitra bisnis dan investor.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
              <img 
                src="/PT_Perseroan_Hero.jpeg" 
                alt="Kepercayaan Bisnis" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Manfaat Perseroan Terbatas (PT)</h2>
          <p className="text-lg text-slate-600 mb-8">PT memiliki banyak manfaat bagi pendiri perusahaan meliputi :</p>
          <div className="grid gap-6">
            {[
              "Kepemilikan PT lebih jelas dan sistemnya disusun berdasarkan kepemilikan saham",
              "Aktivitas bisnis yang lebih banyak karena beberapa bidang usa diharuskan menggunakan badan usaha PT untuk beroperasi",
              "Bentuk usaha sudah badan hukum",
              "Fleksibilitas dalam pengambilan keputusan dan operasional bisnis",
              "Memiliki akses yang lebih terpercaya.",
              "Dari segi perpajakan lebih menguntungkan"
            ].map((manfaat, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-700 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 uppercase tracking-wide">
              “Pilihan Bijak: Harga Termurah, Bonus Melimpah!”
            </h2>
            <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto mt-4">
            {[1, 2].map((num) => (
              <div key={num} className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white">
                <img 
                  src={`/PT.Perseroan_${num}.webp`} 
                  alt={`PT Perseroan Info ${num}`} 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
            Konsultasi Pendirian PT <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function PTPerseorangan() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">PT. Perseorangan</h1>
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Mulai UMKM Anda dengan badan hukum resmi. Solusi tepat untuk pengusaha individu yang ingin membangun bisnis dengan fondasi yang kuat.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop" 
                alt="Individu atau kelompok yang ingin memulai umkm" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Manfaat Perseroan Terbatas (PT) Perorangan bagi pendiri perusahaan meliputi :</h2>
          <div className="grid gap-6">
            {[
              "Kepemilikan PT lebih jelas dan sistemnya disusun berdasarkan kepemilikan saham",
              "Aktifitas bisnis yang lebih banyak karena beberapa bidang usaha diharuskan menggunakan badan usaha PT untuk beroperasi",
              "Bentuk usaha sudah badan hukum",
              "Badan usaha PT dipandang memiliki akses yang lebih terpercaya",
              "Dari segi perpajakan lebih menguntungkan"
            ].map((manfaat, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-700 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 uppercase tracking-wide">“Pilihan Bijak: Harga Termurah, Bonus Melimpah!”</h2>
            <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white">
                <img 
                  src={`/PT.Perseorangan_${num}.webp`} 
                  alt={`Harga dan Bonus PT Perseorangan ${num}`} 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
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
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">CV Komanditer</h1>
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Solusi tepat untuk memulai usaha dengan struktur permodalan yang fleksibel dan proses pendirian yang cepat.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
              <img 
                src="/cv_hero_illustration.jpeg" 
                alt="CV Komanditer" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Manfaat Persekutuan Komanditer (CV)</h2>
          <p className="text-lg text-slate-600 mb-8">CV memiliki banyak manfaat bagi pendiri perusahaan meliputi :</p>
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
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-700 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 uppercase tracking-wide">
              “Pilihan Bijak: Harga Termurah, Bonus Melimpah!”
            </h2>
            <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto mt-4">
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white">
              <img 
                src="/CV_Komanditer_Hero.webp" 
                alt="Paket CV Komanditer" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white">
              <img 
                src="/CV_Komanditer_1.webp" 
                alt="Info CV Komanditer" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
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
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">Tentang Kami</h1>
            <h2 className="text-xl md:text-2xl font-semibold text-blue-600 uppercase tracking-wide">Bantu UMKM Naik Kelas</h2>
          </div>
          
          <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
          
          <div className="prose prose-slate prose-lg text-slate-600">
            <p className="leading-relaxed">
              Kasih Izin adalah bagian dari PT. JURAGAN DUA ENAM yang memberikan layanan legalitas perusahaan untuk membantu para pengusaha dan pelaku bisnis mengembangkan potensi bisnis mereka. Kami terdiri dari tim ahli di bidang legalitas perusahaan yang berdedikasi untuk memberikan solusi inovatif dan terpercaya yang optimal dan sesuai dengan kebutuhan klien.
            </p>
            <p className="leading-relaxed">
              Kami mengutamakan kepuasan pelanggan dengan memberikan layanan yang profesional, transparan, dan terpercaya. Dengan layanan kami, kami berharap dapat membantu Anda menjadi pengaruh dalam bidang bisnis Anda dan mencapai kesuksesan yang diinginkan. Terima kasih telah mempercayakan kami sebagai mitra bisnis Anda di Kasih izin.
            </p>
          </div>
          
          <div className="mt-4">
            <Link to="/#layanan" className="inline-flex items-center justify-center gap-2 font-bold text-sm bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-md">
              Lihat Layanan Kami <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        
        <div className="flex-1 w-full max-w-md md:max-w-none">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-square md:aspect-[4/5] lg:aspect-square">
            <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply z-10 rounded-3xl"></div>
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
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Frame expands from a rounded inset to full screen
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(6% 8% 6% 8% round 32px)", "inset(0% 0% 0% 0% round 0px)"]
  );

  // Image starts smaller so it doesn't get cropped by the frame, then scales up to normal size
  const imageScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  // Scroll hint fades out
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={containerRef} className="h-[200vh] bg-slate-50/50">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col pt-16">
        <div className="w-full h-full p-4 md:p-8 flex-1 flex">
          <motion.div
            style={{ clipPath }}
            className="w-full h-full bg-white shadow-xl border border-slate-200 flex items-center justify-center overflow-hidden relative"
          >
            {/* 
              Using object-contain and a smaller initial scale ensures the image is NEVER cropped.
            */}
            <motion.img
              style={{ scale: imageScale }}
              src="/assets/hero-banner.png"
              alt="Kasih Izin Banner"
              className="w-full h-full max-w-6xl mx-auto object-contain p-4 md:p-8 lg:p-12"
            />
          </motion.div>
        </div>

        <motion.div style={{ opacity: hintOpacity }} className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
           <span className="text-xs font-bold tracking-widest text-blue-600 uppercase bg-white/80 px-4 py-2 rounded-full shadow-sm backdrop-blur-sm border border-slate-100">Scroll ke bawah</span>
           <div className="w-[2px] h-12 bg-slate-200 overflow-hidden rounded-full relative">
             <motion.div
               animate={{ y: ["-100%", "100%"] }}
               transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
               className="absolute top-0 left-0 w-full h-1/2 bg-blue-600 rounded-full"
             />
           </div>
        </motion.div>
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-20 bg-white border-y border-slate-100" id="kenapa">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium w-fit">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Legal Business Solution
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight text-slate-800">
              Dipercaya pelaku usaha di Bandung dan sekitarnya
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Kami mengurus pendirian PT, CV, NIB, dan izin usaha lainnya — cepat, sesuai regulasi, tanpa Anda harus bolak-balik ke instansi.
            </p>
            <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-sm bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 w-fit mt-4 shadow-md">
              Konsultasi Sekarang <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col gap-2">
              <div className="text-4xl font-black text-blue-600">7+</div>
              <div className="text-sm font-medium text-slate-500">Jenis layanan perizinan</div>
            </div>
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col gap-2">
              <div className="text-4xl font-black text-blue-600">Resmi</div>
              <div className="text-sm font-medium text-slate-500">Mitra DPMPTSP Kab. Bandung</div>
            </div>
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 sm:col-span-2 shadow-sm flex flex-col gap-2">
              <div className="text-4xl font-black text-blue-600">Online</div>
              <div className="text-sm font-medium text-slate-500">Proses cepat tanpa perlu antre panjang</div>
            </div>
          </div>
        </div>
      </div>
    </section>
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
    }
  ];

  return (
    <section className="py-24 bg-slate-50/50" id="layanan">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col gap-4 mb-16">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-800">Layanan Perizinan</h2>
          <p className="text-sm text-slate-500 max-w-xl">
            Pilih jenis badan usaha atau izin yang Anda butuhkan. Tim kami membantu dari dokumen sampai terbit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <div key={i} className="group p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-md flex flex-col gap-6 hover:shadow-xl hover:border-slate-400 transition-all duration-300">
              {s.image ? (
                <div className="w-full rounded-2xl overflow-hidden bg-slate-50 relative p-2 border border-slate-100">
                  <img src={s.image} alt={s.title} className="w-full h-auto object-contain rounded-xl" />
                  <div className="absolute top-6 left-6 w-12 h-12 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                    {s.icon}
                  </div>
                </div>
              ) : (
                <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {s.icon}
                </div>
              )}
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-slate-900">{s.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
              <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="text-base font-bold text-blue-600 flex items-center gap-2 mt-2 hover:gap-3 transition-all w-max bg-blue-50 px-6 py-3 rounded-full hover:bg-blue-100">
                Order sekarang <ArrowRight className="w-4 h-4"/>
              </a>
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
    <section className="py-24 bg-white border-t border-slate-200" id="testimoni">
      <div className="max-w-6xl mx-auto px-8">
        {/* Header Testimoni */}
        <div className="flex flex-col items-center text-center gap-4 mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-sm font-semibold shadow-xs">
            <Star className="w-4 h-4 fill-blue-600 text-blue-600" />
            <span>Testimoni Klien Kasih Izin</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900">
            Bukti Nyata Kepuasan Klien Kami
          </h2>
          <div className="w-20 h-1 bg-blue-600 rounded-full my-1"></div>
          <p className="text-lg text-slate-600 leading-relaxed">
            Ratusan pelaku usaha, UMKM, hingga perseroan telah mempercayakan pengurusan legalitas dan perizinan usaha mereka kepada Kasih Izin. Berikut dokumentasi percakapan dan testimoni langsung dari klien kami.
          </p>
        </div>

        {/* Masonry Grid Testimoni */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden bg-white p-2">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                
                {/* Hover overlay with badge */}
                <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex flex-col justify-between p-4 m-2 pointer-events-none">
                  <span className="self-start px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full shadow-md">
                    {item.category}
                  </span>
                  <div className="self-center bg-white/95 text-slate-900 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg backdrop-blur-sm">
                    <ZoomIn className="w-4 h-4 text-blue-600" />
                    Perbesar Foto
                  </div>
                  <span className="text-xs text-white/90 font-medium">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Konsultasi Testimoni */}
        <div className="mt-16 p-8 md:p-12 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left shadow-sm">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
              Ingin Legalitas Usaha Anda Cepat Terbit?
            </h3>
            <p className="text-slate-600 text-base md:text-lg max-w-xl">
              Konsultasikan kebutuhan perizinan dan pendirian badan usaha Anda bersama tim ahli Kasih Izin sekarang.
            </p>
          </div>
          <a
            href="https://wa.me/6289526202232"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-bold text-base bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-lg whitespace-nowrap"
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
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">Pendirian Yayasan</h1>
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Mendirikan badan hukum yang berfokus pada kegiatan sosial, amal, pendidikan, keagamaan, dan kemanusiaan untuk memberikan dampak positif bagi masyarakat.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
              <img 
                src="/yayasan_hero.jpeg" 
                alt="Pendirian Yayasan" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Mendirikan yayasan memiliki manfaat diantaranya:</h2>
          <div className="grid gap-6 mt-8">
            {[
              "Memfasilitasi kegiatan amal dan sosial.",
              "Mendukung pengembangan pendidikan, lingkungan dan kesehatan.",
              "Memberikan kesempatan bagi individu atau kelompok untuk memberikan sumbangan amal atau warisan mereka."
            ].map((manfaat, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-lg text-slate-700 leading-relaxed">{manfaat}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 uppercase tracking-wide">
              Pendirian Yayasan
            </h2>
            <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto mt-4">
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white">
              <img 
                src="/pendirian_yayasan_1.webp" 
                alt="Informasi Yayasan 1" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white">
              <img 
                src="/pendirian_yayasan_2.webp" 
                alt="Informasi Yayasan 2" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
            Konsultasi Pendirian Yayasan <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function SPPIRT() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">SPP-IRT</h1>
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Perizinan Pangan Industri Rumah Tangga (PIRT) bagi UMKM untuk menjamin legalitas, keamanan, dan kualitas produksi pangan.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
              <img 
                src="/spp_irt_hero.jpeg" 
                alt="Produksi Pangan UMKM" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Manfaat SPP-IRT bagi usaha pangan yaitu :</h2>
          <div className="mt-6 text-lg text-slate-700 leading-relaxed">
            Manfaat pembuatan PIRT (Pangan Industri Rumah Tangga) adalah untuk menjamin keamanan dan mutu produk pangan. PIRT juga menjadi bukti komitmen pelaku usaha untuk menjaga kualitas produk yang diproduksi.
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-wide leading-relaxed">
              Berikut adalah Biaya Layanan Pembuatan SPP-IRT di Kasih Izin Indonesia :
            </h2>
            <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="max-w-3xl mx-auto mt-4">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
              <img 
                src="/spp_irt_1.webp" 
                alt="Biaya Layanan SPP-IRT" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
            Konsultasi SPP-IRT <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function PendaftaranMerekHAKI() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">Pendaftaran Merek Dagang HAKI</h1>
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Daftarkan merek dagang Anda secara sah sebagai bentuk perlindungan hak kekayaan intelektual bisnis yang Anda rintis.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
              <img 
                src="/merek_hero.jpeg" 
                alt="Pendaftaran Merek Dagang HAKI" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Fungsi Pendaftaran Merek</h2>
          <div className="mt-6 text-lg text-slate-700 leading-relaxed">
            Sebagai alat bukti bagi pemilik yang berhak atas merek yang didaftarkan dan untuk mencegah orang lain memakai merek yang sama keseluruhan atau pada pokoknya dalam peredaran untuk produk sejenis. Serta sebagai tanda pengenal bagi produk Anda.
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-wide leading-relaxed uppercase">
              Dokumen Persyaratan Pendaftaran Merek
            </h2>
            <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mt-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mt-4">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-blue-600 border-b border-slate-100 pb-4">Pendaftar Perorangan:</h3>
              <ul className="space-y-3 mt-2">
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Foto/scan KTP</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Scan tanda tangan</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-blue-600 border-b border-slate-100 pb-4">Pendaftar Badan Usaha:</h3>
              <ul className="space-y-3 mt-2">
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Foto/scan KTP Direktur</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Foto/scan NPWP Perusahaan</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Scan tanda tangan Direktur</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col gap-4 md:col-span-2">
              <h3 className="text-xl font-bold text-blue-600 border-b border-slate-100 pb-4">Data Merek:</h3>
              <ul className="space-y-3 mt-2 grid sm:grid-cols-2">
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>Nama merek</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span>File logo merek (JPG)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto w-full mt-4">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
            <img 
              src="/pendaftaran_merek_1.webp" 
              alt="Pendaftaran Merek HAKI" 
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
            Konsultasi Pendaftaran Merek <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
}

function NIB() {
  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="flex flex-col gap-16">
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">NIB Perorangan dan Badan</h1>
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Nomor Induk Berusaha (NIB) adalah identitas resmi Anda sebagai pelaku usaha, langkah pertama untuk legalitas bisnis yang aman dan terpercaya.
            </p>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
              <img 
                src="/nib_hero.jpeg" 
                alt="NIB Perorangan dan Badan" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12 mt-8">
          <div className="max-w-4xl mx-auto w-full">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
              <img 
                src="/apakah_oss_rba_itu.webp" 
                alt="Apakah OSS RBA Itu" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Pengertian OSS RBA</h2>
              <p className="text-slate-600 leading-relaxed">
                OSS RBA (Risk Based Approach) adalah sistem perizinan berusaha berdasarkan tingkat risiko kegiatan usaha, berbeda dari OSS 1.1, mempertimbangkan risiko dan skala usaha. Dasar hukumnya adalah Peraturan Pemerintah No. 5 Tahun 2021.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Perizinan Usaha Berbasis Risiko</h2>
              <p className="text-slate-600 leading-relaxed">
                Menentukan jenis perizinan berdasarkan tingkat risiko usaha. Usaha risiko rendah & menengah rendah diurus melalui OSS tanpa verifikasi eksternal, usaha risiko tinggi memerlukan verifikasi instansi terkait. Didasarkan KBLI 2020.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Pengertian NIB</h2>
              <p className="text-slate-600 leading-relaxed">
                NIB (Nomor Induk Berusaha) adalah identitas pelaku usaha yang diterbitkan oleh BKPM melalui sistem OSS, berfungsi sebagai tanda pengenal dan akses berbagai izin usaha. Dasar hukumnya PP No. 24 Tahun 2018.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200 overflow-x-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center uppercase tracking-wide">Klasifikasi Tingkat Risiko</h2>
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="bg-blue-600 text-white font-bold p-4 text-left border border-blue-700 w-1/4 rounded-tl-xl">TINGKAT RISIKO</th>
                <th className="bg-blue-500 text-white font-bold p-4 text-left border border-blue-600 w-1/4">RISIKO RENDAH (R)</th>
                <th className="bg-blue-500 text-white font-bold p-4 text-left border border-blue-600 w-1/4">RISIKO MENENGAH RENDAH (MR)</th>
                <th className="bg-blue-500 text-white font-bold p-4 text-left border border-blue-600 w-1/4">RISIKO MENENGAH TINGGI (MT)</th>
                <th className="bg-blue-500 text-white font-bold p-4 text-left border border-blue-600 w-1/4 rounded-tr-xl">RISIKO TINGGI (T)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="bg-blue-50 text-slate-800 font-semibold p-4 align-top border border-blue-200 rounded-bl-xl">PERIZINAN BERUSAHA</td>
                <td className="p-4 align-top border border-slate-200 text-slate-700">
                  NOMOR INDUK BERUSAHA (NIB)
                </td>
                <td className="p-4 align-top border border-slate-200 text-slate-700">
                  <ol className="list-decimal pl-4 space-y-2">
                    <li>NOMOR INDUK BERUSAHA</li>
                    <li>SERTIFIKAT STANDAR (SS) BERUPA PERNYATAAN MANDIRI.</li>
                  </ol>
                </td>
                <td className="p-4 align-top border border-slate-200 text-slate-700">
                  <ol className="list-decimal pl-4 space-y-2">
                    <li>NOMOR INDUK BERUSAHA (NIB)</li>
                    <li>SERTIFIKAT STANDAR (SS) BERUPA PERNYATAAN MANDIRI YANG HARUS DIVERIFIKASI OLEH KEMENTRIAN / LEMBAGA / PEMERINTAH DAERAH</li>
                  </ol>
                </td>
                <td className="p-4 align-top border border-slate-200 text-slate-700 rounded-br-xl">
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
           <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-wide leading-relaxed uppercase">
              Jasa NIB Perorangan
           </h2>
           <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mt-2 mb-4"></div>
           <div className="max-w-4xl mx-auto w-full">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
              <img 
                src="/jasa_nib_perorangan.webp" 
                alt="Jasa NIB Perorangan" 
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
            Konsultasi NIB Sekarang <ArrowRight className="w-5 h-5" />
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">Penjelasan Seputar Legalitas</h1>
          <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
          <p className="text-xl md:text-2xl font-semibold text-slate-700 leading-relaxed max-w-3xl">
            Apa Perbedaan PT PERSERO, PT PERORANGAN dan CV KOMANDITER?
          </p>
        </div>

        <div className="w-full max-w-2xl mx-auto mt-8 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center">
              <img 
                src={images[currentIndex]} 
                alt={`Rangkaian Penjelasan ${currentIndex + 1}`} 
                className="w-full h-auto object-contain block"
              />
              
              {/* Navigation Overlays */}
              <button 
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-lg border border-slate-100 transition-all hover:scale-105 active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button 
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-lg border border-slate-100 transition-all hover:scale-105 active:scale-95"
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
                className="px-6 py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <div className="px-6 py-2.5 bg-slate-100 rounded-full text-slate-600 font-bold tracking-wide shadow-inner border border-slate-200/60">
                {currentIndex + 1} / {images.length}
              </div>
              <button 
                onClick={handleNext}
                className="px-6 py-2.5 rounded-full border border-transparent bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-6 items-center mt-16">
          <p className="text-xl md:text-2xl font-semibold text-slate-700 leading-relaxed max-w-3xl uppercase">
            SEBERAPA PENTING AKTA PENDIRIAN?
          </p>
        </div>

        <div className="w-full max-w-2xl mx-auto mt-4 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center">
              <img 
                src={images2[currentIndex2]} 
                alt={`Rangkaian Akta Pendirian ${currentIndex2 + 1}`} 
                className="w-full h-auto object-contain block"
              />
              
              {/* Navigation Overlays */}
              <button 
                onClick={handlePrev2}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-lg border border-slate-100 transition-all hover:scale-105 active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button 
                onClick={handleNext2}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-lg border border-slate-100 transition-all hover:scale-105 active:scale-95"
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
                className="px-6 py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <div className="px-6 py-2.5 bg-slate-100 rounded-full text-slate-600 font-bold tracking-wide shadow-inner border border-slate-200/60">
                {currentIndex2 + 1} / {images2.length}
              </div>
              <button 
                onClick={handleNext2}
                className="px-6 py-2.5 rounded-full border border-transparent bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">Paket Website Perusahaan</h1>
          <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-700 leading-relaxed max-w-3xl">
            Seberapa Pentingnya Website Untuk Usaha?
          </h2>
        </div>

        <div className="w-full max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200 text-left">
          <p className="text-lg text-slate-700 leading-relaxed mb-8">
            Iklan di website penting karena <span className="font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-md">dapat memperluas jangkauan pasar, meningkatkan penjualan, dan meningkatkan kredibilitas produk</span>.
          </p>
          
          <p className="text-lg text-slate-700 font-semibold mb-6">
            Berikut ini adalah beberapa manfaat iklan di website:
          </p>

          <ul className="flex flex-col gap-4 text-slate-600 leading-relaxed mb-12">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <div><strong className="text-slate-800">Jangkauan luas:</strong> Iklan di website dapat menjangkau audiens yang lebih luas, bahkan di luar negeri.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <div><strong className="text-slate-800">Target tepat:</strong> Iklan di website dapat menargetkan audiens yang tepat berdasarkan demografi, minat, dan perilaku.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <div><strong className="text-slate-800">Analisis performa:</strong> Iklan di website dapat melacak performa iklan secara rinci, termasuk statistik kunjungan.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <div><strong className="text-slate-800">Hemat biaya:</strong> Iklan di website dapat lebih hemat biaya daripada iklan di media cetak atau TV.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <div><strong className="text-slate-800">Kredibilitas:</strong> Website resmi yang profesional dapat membuat pelanggan potensial lebih percaya dan yakin dengan produk.</div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              <div><strong className="text-slate-800">Mudah diakses:</strong> Website dapat diakses kapan saja dan di mana saja, sehingga pelanggan dapat membeli produk secara fleksibel.</div>
            </li>
          </ul>
          
          <p className="text-slate-600 leading-relaxed italic border-l-4 border-blue-500 pl-4 mb-12">
            Iklan di website juga dapat dipromosikan melalui marketplace.
          </p>
          
          <div className="w-full">
            <img 
              src="/paket_website_1.png" 
              alt="Paket Website Perusahaan" 
              className="w-full h-auto object-contain rounded-2xl shadow-xl border border-slate-100"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 items-center mt-12">
          <p className="text-xl md:text-2xl font-semibold text-slate-700 leading-relaxed max-w-3xl uppercase">
            Berikut Paket Website Untuk Perusahaan :
          </p>
        </div>

        <div className="w-full max-w-2xl mx-auto mt-4 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2">
            <div className="relative w-full rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center">
              <img 
                src={images[currentIndex]} 
                alt={`Paket Website ${currentIndex + 1}`} 
                className="w-full h-auto object-contain block"
              />
              
              {/* Navigation Overlays */}
              <button 
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-lg border border-slate-100 transition-all hover:scale-105 active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button 
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-lg border border-slate-100 transition-all hover:scale-105 active:scale-95"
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
                className="px-6 py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <div className="px-6 py-2.5 bg-slate-100 rounded-full text-slate-600 font-bold tracking-wide shadow-inner border border-slate-200/60">
                {currentIndex + 1} / {images.length}
              </div>
              <button 
                onClick={handleNext}
                className="px-6 py-2.5 rounded-full border border-transparent bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors flex items-center gap-2 shadow-sm"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 items-center mt-12">
          <p className="text-xl md:text-2xl font-semibold text-slate-700 leading-relaxed max-w-3xl uppercase text-center">
            Beberapa Portofolio Landing Page Kami
          </p>
        </div>

        <div className="w-full max-w-6xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <a href="https://skincare.webiz.my.id/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <img src="/portofolio_1.png" alt="Portofolio Skincare" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://mobilsuzuki.webiz.my.id/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <img src="/portofolio_2.png" alt="Portofolio Mobil Suzuki" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://webiz.my.id/jeans/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <img src="/portofolio_3.webp" alt="Portofolio Jeans" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://webiz.my.id/jamu/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <img src="/portofolio_4.png" alt="Portofolio Jamu" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://cicimarthantravel.com/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <img src="/portofolio_5.png" alt="Portofolio Travel" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://webiz.my.id/perum/" target="_blank" rel="noopener noreferrer" className="block group">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <img src="/portofolio_6.png" alt="Portofolio Perumahan" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
          <a href="https://www.tokopapanbungabandung.com/" target="_blank" rel="noopener noreferrer" className="block group md:col-span-2 lg:col-span-1">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white p-2 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <img src="/portofolio_7.webp" alt="Portofolio Toko Papan Bunga" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
          </a>
        </div>

        <div className="text-center mt-12">
          <a href="https://wa.me/6289526202232" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-10 py-5 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl">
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
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">KBLI 2020</h1>
          <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
          <p className="text-xl md:text-2xl font-semibold text-slate-700 leading-relaxed max-w-3xl">
            Klasifikasi Baku Lapangan Usaha Indonesia (KBLI) Tahun 2020
          </p>
        </div>

        <div className="w-full h-[600px] md:h-[800px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
          <iframe 
            src="/kbli-2020.pdf" 
            title="KBLI 2020 PDF"
            className="w-full h-full rounded-xl border-none bg-slate-50"
          >
            <p>Your browser does not support PDFs. <a href="/kbli-2020.pdf">Download the PDF</a>.</p>
          </iframe>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-4">
          <a 
            href="/kbli-2020.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-slate-800 text-white px-8 py-4 rounded-full hover:bg-slate-900 transition-all hover:scale-105 active:scale-95 shadow-lg w-full sm:w-auto"
          >
            <ExternalLink className="w-5 h-5" /> Buka di Tab Baru
          </a>
          <a 
            href="/kbli-2020.pdf" 
            download="KBLI_2020.pdf"
            className="inline-flex items-center justify-center gap-2 font-bold text-lg bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-lg w-full sm:w-auto"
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
      // Menggunakan Google Apps Script Web App URL untuk submit ke Google Sheets
      // URL ini sudah dihubungkan dengan script Google Sheet Anda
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
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">Contact</h1>
          
          <p className="text-xl text-slate-700 leading-relaxed">
            Apakah anda ingin mengurus pendirian usaha, perizinan, HAKI perusahaan anda? isi formulir di bawah ini dan kami akan segera menghubungi Anda.
          </p>
          
          <p className="text-xl text-slate-700 leading-relaxed">
            Tidak suka menunggu? WHATSAPP kami saja dengan menekan Nomer Admin di sebelah kiri bawah layar anda. Kami akan senang untuk berbicara dengan Anda.
          </p>
        </div>

        <div className="w-full grid md:grid-cols-2 gap-16 mt-8">
          
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-2">Office</h2>
            <div className="flex flex-col gap-2 text-lg text-slate-700">
              <p>Jl.Kubang Mas III</p>
              <p>Cipagalo, Kecamatan Bojongsoang</p>
              <p>City, Bandung 40287</p>
              <p>Indonesia</p>
              <a href="mailto:kasihizinaja@gmail.com" className="hover:text-blue-600 transition-colors underline underline-offset-4 decoration-slate-300 hover:decoration-blue-600">kasihizinaja@gmail.com</a>
              <a href="https://wa.me/6289526202232" className="hover:text-blue-600 transition-colors underline underline-offset-4 decoration-slate-300 hover:decoration-blue-600">0895 2620 2232</a>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">Send Us<br/>a<br/>Message</h2>
            
            {status === 'success' ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 flex flex-col items-center text-center gap-4 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Pesan Terkirim!</h3>
                <p className="text-lg text-slate-600">Terima kasih telah menghubungi kami. Tim kami akan segera merespons pesan Anda.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-4 px-6 py-3 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-colors"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-6 w-full relative" onSubmit={handleSubmit}>
                {status === 'error' && (
                  <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-200">
                    Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.
                  </div>
                )}
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="nama" className="font-bold text-slate-900">Nama <span className="text-slate-500 font-normal text-sm">(wajib)</span></label>
                  <input 
                    type="text" 
                    id="nama" 
                    value={formData.nama}
                    onChange={handleChange}
                    className="w-full border-b border-slate-300 bg-slate-50/50 py-3 px-4 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors disabled:opacity-50"
                    required
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="surel" className="font-bold text-slate-900">Surel <span className="text-slate-500 font-normal text-sm">(wajib)</span></label>
                  <input 
                    type="email" 
                    id="surel" 
                    value={formData.surel}
                    onChange={handleChange}
                    className="w-full border-b border-slate-300 bg-slate-50/50 py-3 px-4 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors disabled:opacity-50"
                    required
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="telepon" className="font-bold text-slate-900">Nomor Telepon</label>
                  <input 
                    type="tel" 
                    id="telepon" 
                    value={formData.telepon}
                    onChange={handleChange}
                    className="w-full border-b border-slate-300 bg-slate-50/50 py-3 px-4 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors disabled:opacity-50"
                    disabled={status === 'submitting'}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="pesan" className="font-bold text-slate-900">Tulis Pertanyaan / Komentar</label>
                  <textarea 
                    id="pesan" 
                    rows={5}
                    value={formData.pesan}
                    onChange={handleChange}
                    className="w-full border border-slate-300 bg-slate-50/50 p-4 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors resize-y disabled:opacity-50"
                    disabled={status === 'submitting'}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 py-4 mt-2 bg-slate-200 text-slate-800 font-bold rounded-full hover:bg-slate-300 transition-colors border border-slate-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-slate-800 border-t-transparent rounded-full animate-spin"></div>
                      Mengirim...
                    </>
                  ) : (
                    'Kirim'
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
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center mb-2">
              <img src="/Logo_Kasih_Izin.jpg" alt="Logo Kasih Izin" className="h-16 w-16 rounded-full object-cover bg-white shadow-sm border border-slate-100" />
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs mt-2">
              Jl. Batusari Komplek Buana Citra Ciwastra No. D-3, Buahbatu, Kec. Bojongsoang, Kab. Bandung
            </p>
            <p className="text-lg font-bold text-slate-900 mt-2">0895 2620 2232</p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-slate-900 mb-2">Layanan</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-500">
              <li><a href="#layanan" className="hover:text-blue-600 transition-colors">PT & CV</a></li>
              <li><a href="#layanan" className="hover:text-blue-600 transition-colors">NIB</a></li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-slate-900 mb-2">Sosial Media</h4>
            <ul className="space-y-3 text-sm font-medium text-slate-500">
              <li><a href="https://www.instagram.com/kasihizin.official/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@kasihizin.id" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-8 flex flex-col items-center justify-center text-center">
          <p className="text-sm font-medium text-slate-500">
            &copy; 2026 Kasih Izin Indonesia. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
