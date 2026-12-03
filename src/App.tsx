/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  MapPin, 
  Phone, 
  Clock, 
  Search, 
  Menu, 
  X, 
  FileText, 
  AlertTriangle, 
  Camera, 
  Car, 
  Users, 
  TrendingUp, 
  ExternalLink, 
  ChevronRight, 
  CheckCircle2, 
  Info, 
  Navigation, 
  Activity, 
  Award, 
  Send,
  Calendar,
  Eye,
  Lock,
  HelpCircle,
  PhoneCall
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState<any>(null);
  const [activeNewsModal, setActiveNewsModal] = useState<any>(null);
  const [mapFilter, setMapFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Complaint Form state
  const [complaintForm, setComplaintForm] = useState({
    name: '',
    phone: '',
    location: '',
    category: 'Kemacetan',
    description: ''
  });
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintForm.name || !complaintForm.phone || !complaintForm.description) {
      showToast('Mohon lengkapi data pengaduan dengan benar.');
      return;
    }
    setComplaintSubmitted(true);
    showToast('Laporan pengaduan berhasil dikirim ke TMC Polda NTB.');
  };

  // Service data
  const services = [
    {
      id: 'sim',
      title: 'SIM Online',
      category: 'Penerbitan SIM',
      desc: 'Pendaftaran dan perpanjangan SIM A, C, dan B secara online praktis.',
      icon: <FileText className="w-6 h-6 text-blue-400" />,
      requirements: ['KTP Asli & Fotokopi', 'Surat Keterangan Sehat Jasmani & Rohani', 'Lulus Uji Teori & Praktik (untuk SIM Baru)', 'SIM Lama (untuk Perpanjangan)'],
      procedure: '1. Unduh aplikasi Digital Korlantas Polri / akses portal\n2. Registrasi nomor telepon\n3. Pilih menu SIM lalu pengajuan permohonan\n4. Unggah dokumen dan ikuti verifikasi'
    },
    {
      id: 'stnk',
      title: 'STNK dan BPKB',
      category: 'Registrasi Kendaraan',
      desc: 'Layanan pengesahan tahunan, perpanjangan 5 tahunan, serta mutasi.',
      icon: <Car className="w-6 h-6 text-blue-400" />,
      requirements: ['STNK Asli & BPKB Asli', 'KTP Pemilik Kendaraan Sesuai STNK', 'Cek Fisik Kendaraan (untuk perpanjangan 5 tahun)'],
      procedure: '1. Datang ke Kantor Samsat terdekat di NTB atau via Samsat Digital\n2. Serahkan berkas ke loket\n3. Lakukan pembayaran pajak kendaraan bermotor\n4. Pengambilan STNK baru'
    },
    {
      id: 'etle',
      title: 'Informasi ETLE',
      category: 'Penegakan Hukum',
      desc: 'Cek konfirmasi pelanggaran lalu lintas elektronik (ETLE) di wilayah NTB.',
      icon: <Camera className="w-6 h-6 text-blue-400" />,
      requirements: ['Nomor Plat Kendaraan (Plat Nomor)', 'Nomor NIK Pemilik pada STNK'],
      procedure: '1. Masukkan nomor plat kendaraan pada portal cek ETLE\n2. Lihat detail foto bukti pelanggaran dan lokasi\n3. Lakukan konfirmasi dan pembayaran denda via BRIVA'
    },
    {
      id: 'pengaduan',
      title: 'Pengaduan Lalu Lintas',
      category: 'Layanan Masyarakat',
      desc: 'Laporkan kemacetan, pelanggaran, atau fasilitas jalan rusak di NTB.',
      icon: <AlertTriangle className="w-6 h-6 text-amber-400" />,
      requirements: ['Identitas pelapor valid', 'Foto/Video bukti kejadian (opsional)', 'Lokasi dan waktu kejadian'],
      procedure: '1. Isi formulir pengaduan digital\n2. Sertakan titik lokasi kejadian di NTB\n3. Tim TMC Polda NTB segera menindaklanjuti laporan'
    },
    {
      id: 'kecelakaan',
      title: 'Informasi Kecelakaan',
      category: 'Bantuan Darurat',
      desc: 'Layanan evakuasi, penanganan laka lantas, dan klaim Jasa Raharja.',
      icon: <Shield className="w-6 h-6 text-blue-400" />,
      requirements: ['Laporan kejadian cepat', 'Nomor darurat TMC Polda NTB (0370-110)', 'Koordinasi petugas medis/ambulans'],
      procedure: '1. Hubungi Call Center 110 atau TMC Polda NTB\n2. Petugas segera meluncur ke lokasi kejadian\n3. Pembuatan laporan polisi untuk klaim asuransi'
    },
    {
      id: 'rekayasa',
      title: 'Rekayasa Lalu Lintas',
      category: 'Info Jalur',
      desc: 'Informasi buka-tutup jalur wisata, evakuasi, dan rekayasa jalan utama.',
      icon: <Navigation className="w-6 h-6 text-blue-400" />,
      requirements: ['Akses informasi real-time portal', 'Peta rute alternatif NTB'],
      procedure: '1. Pantau peta interaktif dan pengumuman resmi\n2. Patuhi arahan petugas di lapangan'
    }
  ];

  // News data
  const newsList = [
    {
      id: 1,
      title: 'Polda NTB Siapkan Pengamanan Arus Lalu Lintas Jelang Event Internasional Mandalika',
      date: '1 Desember 2026',
      category: 'Operasi Kepolisian',
      summary: 'Direktorat Lalu Lintas Polda NTB mengerahkan 450 personel gabungan untuk memastikan kelancaran jalur wisata Mataram - Mandalika.',
      image: '/src/assets/images/traffic_police_ntb_1796192388973.jpg',
      content: 'Mataram — Direktorat Lalu Lintas Polda NTB menyiapkan rekayasa arus lalu lintas guna mengantisipasi peningkatan volume kendaraan menuju Kawasan Ekonomi Khusus (KEK) Mandalika. Pengamanan ini melibatkan pos pantau terpadu serta pemantauan berbasis kamera ETLE statis dan mobile.'
    },
    {
      id: 2,
      title: 'Sosialisasi Keselamatan Berkendara dan Pembagian Helm Standar di Rinjani',
      date: '28 November 2026',
      category: 'Humas & Edukasi',
      summary: 'Polantas Polda NTB mengkampanyekan tertib berlalu lintas kepada komunitas ojek wisata dan pengendara lokal di kaki Gunung Rinjani.',
      image: '/src/assets/images/hero_rinjani_ntb_1796192389051.jpg',
      content: 'Lombok Timur — Sebagai upaya menekan angka fatalitas kecelakaan di jalur pegunungan yang curam, Polantas Polda NTB menggelar edukasi keselamatan serta pemeriksaan kelaikan kendaraan wisata.'
    },
    {
      id: 3,
      title: 'Penerapan ETLE Mobile di Sepanjang Jalan Protokol Mataram Efektif Tekan Pelanggaran',
      date: '25 November 2026',
      category: 'Teknologi & ETLE',
      summary: 'Sistem tilang elektronik mobile yang dioperasikan personel Ditlantas NTB berhasil meningkatkan kepatuhan pengendara hingga 45%.',
      image: '/src/assets/images/ntb_culture_tenun_1796192389582.jpg',
      content: 'Mataram — Penggunaan kamera ETLE mobile di jalan-jalan protokol Kota Mataram menunjukkan hasil signifikan dalam mendisiplinkan pengendara yang tidak menggunakan helm dan melanggar marka jalan.'
    }
  ];

  // Map simulation points
  const mapPoints = [
    { id: 1, name: 'Simpang Rembiga, Mataram', type: 'normal', status: 'Lancar (Arus Normal)', lat: '-8.583', lng: '116.115', coord: '25% 35%' },
    { id: 2, name: 'Bundaran Giri Menang, Lembar', type: 'jam', status: 'Padat Merayap (Aktivitas Pelabuhan)', lat: '-8.712', lng: '116.082', coord: '20% 70%' },
    { id: 3, name: 'Kawasan KEK Mandalika, Lombok Tengah', type: 'police', status: 'Pos Pantau Siaga & Lancar', lat: '-8.895', lng: '116.283', coord: '65% 85%' },
    { id: 4, name: 'Jalur Wisata Senggigi', type: 'normal', status: 'Lancar & Kondusif', lat: '-8.492', lng: '116.046', coord: '15% 20%' },
    { id: 5, name: 'Simpang BTN Lendang Nai, Praya', type: 'warning', status: 'Titik Rawan / Hati-hati', lat: '-8.705', lng: '116.275', coord: '60% 60%' },
    { id: 6, name: 'Pusat Kota Bima (Jl. Soekarno Hatta)', type: 'normal', status: 'Arus Lancar Terkendali', lat: '-8.465', lng: '118.725', coord: '85% 50%' },
  ];

  const filteredMapPoints = mapFilter === 'all' ? mapPoints : mapPoints.filter(p => p.type === mapFilter);

  // Gallery items
  const galleryItems = [
    { id: 1, title: 'Kain Tenun Tradisional Sasak', category: 'Budaya NTB', image: '/src/assets/images/ntb_culture_tenun_1796192389582.jpg' },
    { id: 2, title: 'Patroli Humanis Polantas di Jalur Wisata', category: 'Pengamanan & Patroli', image: '/src/assets/images/traffic_police_ntb_1796192388973.jpg' },
    { id: 3, title: 'Keindahan Lanskap Rinjani & Jalan Protokol', category: 'Budaya NTB', image: '/src/assets/images/hero_rinjani_ntb_1796192389051.jpg' },
    { id: 4, title: 'Pelayanan SIM Keliling di Kabupaten Sumbawa', category: 'Pelayanan Publik', image: '/src/assets/images/traffic_police_ntb_1796192388973.jpg' },
  ];

  const filteredGallery = galleryFilter === 'all' ? galleryItems : galleryItems.filter(g => g.category.toLowerCase().includes(galleryFilter.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-blue-900/90 border border-blue-500 text-white px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-3 animate-fade-in">
          <Info className="w-5 h-5 text-blue-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* TOP HEADER / NAVBAR */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 shadow-xl py-3.5' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          
          {/* Zone 1: Brand Wordmark */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-slate-900 border border-blue-500/30 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-amber-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors whitespace-nowrap">
                KORLANTAS POLDA NTB
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                Direktorat Lalu Lintas
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#beranda" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Beranda</a>
            <a href="#profil" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Profil</a>
            <a href="#lalu-lintas" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Informasi Lalu Lintas</a>
            <a href="#layanan" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Layanan</a>
            <a href="#pengaduan" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Pengaduan</a>
            <a href="#kontak" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Kontak</a>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a href="tel:110" className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all shadow-lg shadow-blue-900/40 whitespace-nowrap">
              <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
              <span>Darurat 110</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 p-6 shadow-2xl flex flex-col gap-4 animate-fade-in">
            <a href="#beranda" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-200 hover:text-blue-400 py-1.5 border-b border-slate-800/60">Beranda</a>
            <a href="#profil" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-200 hover:text-blue-400 py-1.5 border-b border-slate-800/60">Profil</a>
            <a href="#lalu-lintas" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-200 hover:text-blue-400 py-1.5 border-b border-slate-800/60">Informasi Lalu Lintas</a>
            <a href="#layanan" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-200 hover:text-blue-400 py-1.5 border-b border-slate-800/60">Layanan</a>
            <a href="#pengaduan" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-200 hover:text-blue-400 py-1.5 border-b border-slate-800/60">Pengaduan</a>
            <a href="#kontak" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-slate-200 hover:text-blue-400 py-1.5">Kontak</a>
            <div className="pt-2">
              <a href="tel:110" className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl shadow-lg">
                <PhoneCall className="w-4 h-4 text-amber-300" />
                <span>Call Center Darurat 110</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="beranda" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
        {/* Full-width Background Image combining City, Mountain (Rinjani), and Sea */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_ntb_clean_composite_1796279863530.jpg" 
            alt="Landmark NTB: Kota Mataram, Gunung Rinjani, dan Pantai Laut" 
            className="w-full h-full object-cover object-center scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/45 to-slate-950/20" />
          <div className="absolute inset-0 bg-blue-950/15 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex flex-col items-start">
          <div className="max-w-2xl flex flex-col items-start text-left">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/50 border border-blue-500/40 text-blue-300 text-xs font-semibold mb-6 shadow-inner backdrop-blur-md">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Portal Resmi Direktorat Lalu Lintas Polda NTB</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.15] text-balance drop-shadow-md">
              Lalu Lintas Tertib, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-300">NTB Aman dan Nyaman</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-200 mb-8 font-normal leading-relaxed text-balance drop-shadow">
              Mewujudkan pelayanan lalu lintas yang modern, profesional, dan humanis untuk masyarakat Nusa Tenggara Barat.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a 
                href="#layanan" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 group"
              >
                <span>Layanan Masyarakat</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#lalu-lintas" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-sm transition-all flex items-center justify-center gap-2 backdrop-blur-md"
              >
                <Activity className="w-4 h-4 text-blue-400" />
                <span>Pantau Lalu Lintas</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* PROFIL / SAMBUTAN DRLANTAS */}
      <section id="profil" className="py-20 bg-slate-900/50 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
                <img 
                  src="/src/assets/images/traffic_police_ntb_1796192388973.jpg" 
                  alt="Petugas Polantas Polda NTB" 
                  className="w-full h-[400px] object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-blue-400">Direktorat Lalu Lintas</div>
                  <div className="text-lg font-bold text-white">Polda Nusa Tenggara Barat</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-900/30 text-blue-400 text-xs font-semibold">
                <span>Profil Institusi</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                Komitmen Pelayanan Prima Berbasis Digital & Budaya Lokal
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Korlantas Polda NTB berdedikasi tinggi memberikan pelayanan terbaik bagi masyarakat dan wisatawan di Pulau Lombok dan Sumbawa. Dengan memadukan teknologi modern seperti ETLE (Electronic Traffic Law Enforcement) dan pendekatan humanis khas kearifan lokal Sasak, Samawa, dan Mbojo, kami siap mengawal keamanan, keselamatan, ketertiban, dan kelancaran lalu lintas (Kamseltibcar Lantas).
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="font-semibold text-white mb-1 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span>Modernisasi ETLE</span>
                  </div>
                  <p className="text-xs text-slate-400">Pengawasan pelanggaran otomatis berbasis kamera AI di titik strategis.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="font-semibold text-white mb-1 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span>Pelayanan Cepat & Transparan</span>
                  </div>
                  <p className="text-xs text-slate-400">Proses pengurusan SIM, STNK, dan pengaduan cepat tanpa birokrasi berbelit.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LAYANAN UTAMA (CORE SERVICES) */}
      <section id="layanan" className="py-24 relative bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-3 block">
              Portal Layanan Publik
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Layanan Utama Korlantas Polda NTB
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Akses cepat seluruh fasilitas administrasi dan pengaduan lalu lintas secara online dan terpadu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div 
                key={svc.id}
                className="group p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {svc.icon}
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {svc.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                <button 
                  onClick={() => setActiveServiceModal(svc)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-blue-600 text-slate-200 hover:text-white font-medium text-xs transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>Akses Layanan</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INFORMASI DAN KONDISI LALU LINTAS (INTERACTIVE MAP SIMULATION) */}
      <section id="lalu-lintas" className="py-24 bg-slate-900/60 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2 block">
                Pemantauan Real-Time
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Informasi & Kondisi Lalu Lintas NTB
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Peta interaktif titik pantau arus lalu lintas, pos polantas, dan titik rawan di Lombok & Sumbawa.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 bg-slate-950 rounded-xl border border-slate-800 overflow-x-auto">
              <button 
                onClick={() => setMapFilter('all')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${mapFilter === 'all' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Semua Titik
              </button>
              <button 
                onClick={() => setMapFilter('normal')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${mapFilter === 'normal' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Lancar
              </button>
              <button 
                onClick={() => setMapFilter('jam')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${mapFilter === 'jam' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Padat
              </button>
              <button 
                onClick={() => setMapFilter('police')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${mapFilter === 'police' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Pos Polisi
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Interactive Simulated Map Box */}
            <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 p-6 relative overflow-hidden shadow-2xl min-h-[480px] flex flex-col justify-between">
              <div className="absolute inset-0 bg-tenun-pattern opacity-40 pointer-events-none" />
              
              {/* Map Header details */}
              <div className="relative z-10 flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-ping" />
                  <span className="text-xs font-semibold text-white tracking-wider uppercase">TMC Live Radar NTB (Simulasi)</span>
                </div>
                <span className="text-[11px] text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                  Update: Live Hari Ini
                </span>
              </div>

              {/* Simulated Map Visual Area */}
              <div className="relative z-10 my-8 flex-1 flex items-center justify-center min-h-[300px]">
                <div className="w-full max-w-2xl h-72 rounded-xl bg-slate-900/80 border border-slate-800 relative flex items-center justify-center p-6 overflow-hidden">
                  
                  {/* Stylized Map Grid / Background lines */}
                  <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
                  
                  {/* Map representation graphics */}
                  <div className="absolute text-center text-slate-500 text-xs font-medium">
                    <MapPin className="w-8 h-8 text-blue-500 mx-auto mb-2 animate-bounce" />
                    <span>Peta Wilayah Hukum Polda NTB (Lombok - Sumbawa)</span>
                    <span className="block text-[10px] text-slate-600 mt-1">Klik marker di bawah untuk melihat detail arus</span>
                  </div>

                  {/* Marker Pins placed visually */}
                  {filteredMapPoints.map((pt, idx) => (
                    <div 
                      key={pt.id} 
                      className="absolute group/pin cursor-pointer"
                      style={{ top: `${20 + (idx * 12)}%`, left: `${15 + (idx * 14)}%` }}
                      onClick={() => showToast(`Lokasi: ${pt.name} — Status: ${pt.status}`)}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg flex items-center justify-center animate-pulse ${
                        pt.type === 'normal' ? 'bg-emerald-500' : pt.type === 'jam' ? 'bg-amber-500' : pt.type === 'warning' ? 'bg-rose-500' : 'bg-blue-500'
                      }`} />
                      <div className="absolute left-6 top-0 bg-slate-900 text-white text-[10px] px-2.5 py-1 rounded shadow-xl border border-slate-700 whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity z-20 pointer-events-none">
                        {pt.name}
                      </div>
                    </div>
                  ))}

                </div>
              </div>

              {/* Map Footer Legend */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>Lancar</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span>Padat</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span>Rawan / Macet</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span>Pos Polisi</span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500">*Data simulasi untuk keperluan pratinjau sistem</span>
              </div>
            </div>

            {/* Side Panel: Live Traffic Feed */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2 pb-3 border-b border-slate-800">
                  <Activity className="w-4 h-4 text-blue-400" />
                  <span>Status Ruas Jalan Utama NTB</span>
                </h3>

                <div className="space-y-3.5">
                  {mapPoints.map((pt) => (
                    <div key={pt.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-white">{pt.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                          pt.type === 'normal' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50' : 
                          pt.type === 'jam' ? 'bg-amber-950 text-amber-400 border border-amber-800/50' : 'bg-blue-950 text-blue-400 border border-blue-800/50'
                        }`}>
                          {pt.type === 'normal' ? 'Lancar' : pt.type === 'jam' ? 'Padat' : 'Siaga'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{pt.status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* STATISTIK LALU LINTAS */}
      <section className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2 block">
              Akuntabilitas Kinerja
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Statistik & Pelayanan Lalu Lintas
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Indikator kinerja penanganan dan pelayanan masyarakat Ditlantas Polda NTB.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tabular-nums">142.500+</div>
              <div className="text-xs font-semibold text-blue-400 mb-1">Pelayanan Masyarakat</div>
              <p className="text-[11px] text-slate-400">Pengurusan SIM, STNK & Mutasi tahun berjalan</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tabular-nums">98.4%</div>
              <div className="text-xs font-semibold text-emerald-400 mb-1">Tingkat Penyelesaian ETLE</div>
              <p className="text-[11px] text-slate-400">Konfirmasi dan penindakan tilang elektronik</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tabular-nums">-18.2%</div>
              <div className="text-xs font-semibold text-blue-400 mb-1">Penurunan Laka Lantas</div>
              <p className="text-[11px] text-slate-400">Hasil dari patroli rutin & sosialisasi keselamatan</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tabular-nums">24 Jam</div>
              <div className="text-xs font-semibold text-amber-400 mb-1">Siaga Call Center 110</div>
              <p className="text-[11px] text-slate-400">Respon cepat aduan kemacetan dan darurat</p>
            </div>
          </div>

        </div>
      </section>

      {/* BERITA DAN INFORMASI (EDITORIAL NEWS LAYOUT) */}
      <section className="py-24 bg-slate-900/50 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2 block">
                Warta Kepolisian
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Berita & Informasi Terkini
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Informasi resmi kegiatan operasional, imbauan, dan sosialisasi Ditlantas Polda NTB.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {newsList.map((item, idx) => (
              <div 
                key={item.id}
                onClick={() => setActiveNewsModal(item)}
                className="group cursor-pointer rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 bg-blue-900/90 text-blue-200 text-[10px] font-semibold px-3 py-1 rounded-full border border-blue-500/40">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center gap-2 text-xs font-semibold text-blue-400 group-hover:underline">
                  <span>Baca Selengkapnya</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* GALERI BUDAYA DAN KEGIATAN */}
      <section className="py-24 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2 block">
                Identitas & Aktivitas
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Galeri Budaya & Kegiatan Polantas NTB
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Harmoni antara kearifan lokal Nusa Tenggara Barat dan profesionalisme tugas kepolisian.
              </p>
            </div>

            {/* Gallery Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 bg-slate-900 rounded-xl border border-slate-800 overflow-x-auto">
              <button 
                onClick={() => setGalleryFilter('all')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${galleryFilter === 'all' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Semua
              </button>
              <button 
                onClick={() => setGalleryFilter('Budaya')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${galleryFilter === 'Budaya' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Budaya NTB
              </button>
              <button 
                onClick={() => setGalleryFilter('Pengamanan')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${galleryFilter === 'Pengamanan' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Patroli
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGallery.map((item) => (
              <div key={item.id} className="group relative rounded-2xl overflow-hidden border border-slate-800 shadow-xl h-72">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-widest">{item.category}</span>
                  <div className="text-sm font-bold text-white mt-1">{item.title}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FORMULIR PENGADUAN MASYARAKAT */}
      <section id="pengaduan" className="py-24 bg-slate-900/50 border-t border-slate-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2 block">
              Layanan Pengaduan TMC
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Sampaikan Pengaduan & Laporan Lalu Lintas
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Ada kemacetan, kecelakaan, atau pelanggaran di wilayah NTB? Laporkan segera kepada petugas kami.
            </p>
          </div>

          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-8 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            {complaintSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-950 border border-emerald-500/50 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Laporan Berhasil Terkirim</h3>
                <p className="text-slate-300 text-sm max-w-md mx-auto">
                  Terima kasih, laporan Anda telah diterima oleh TMC Polda NTB dan sedang diteruskan ke petugas piket lapangan untuk ditindaklanjuti.
                </p>
                <button 
                  onClick={() => {
                    setComplaintSubmitted(false);
                    setComplaintForm({ name: '', phone: '', location: '', category: 'Kemacetan', description: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-lg"
                >
                  Kirim Pengaduan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleComplaintSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Nama Lengkap</label>
                    <input 
                      type="text" 
                      placeholder="Masukkan nama Anda"
                      value={complaintForm.name}
                      onChange={(e) => setComplaintForm({...complaintForm, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Nomor WhatsApp / Telepon</label>
                    <input 
                      type="tel" 
                      placeholder="Contoh: 081234567890"
                      value={complaintForm.phone}
                      onChange={(e) => setComplaintForm({...complaintForm, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Lokasi Kejadian di NTB</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Jl. Langko Mataram / Simpang Mandalika"
                      value={complaintForm.location}
                      onChange={(e) => setComplaintForm({...complaintForm, location: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Kategori Masalah</label>
                    <select 
                      value={complaintForm.category}
                      onChange={(e) => setComplaintForm({...complaintForm, category: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Kemacetan">Kemacetan Lalu Lintas</option>
                      <option value="Pelanggaran">Pelanggaran / Parkir Liar</option>
                      <option value="Kecelakaan">Kecelakaan Lalu Lintas</option>
                      <option value="Fasilitas Jalan">Fasilitas Jalan / Lampu Merah Rusak</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Deskripsi Detail Pengaduan</label>
                  <textarea 
                    rows={4}
                    placeholder="Jelaskan kronologi atau kondisi yang dilaporkan..."
                    value={complaintForm.description}
                    onChange={(e) => setComplaintForm({...complaintForm, description: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Laporan Pengaduan</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="kontak" className="bg-[#0B132B] border-t border-slate-800 text-slate-400 relative overflow-hidden">
        {/* Subtle Tenun Pattern Background */}
        <div className="absolute inset-0 bg-tenun-pattern opacity-25 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
            
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
                  <Shield className="w-5 h-5 text-amber-300" />
                </div>
                <span className="text-base font-bold text-white tracking-tight">KORLANTAS POLDA NTB</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                Portal resmi Direktorat Lalu Lintas Kepolisian Daerah Nusa Tenggara Barat. Melayani dengan profesional, modern, dan humanis demi keamanan berlalu lintas.
              </p>
              <div className="pt-2 text-xs text-slate-300 space-y-1">
                <p className="font-semibold text-white">Kantor Direktorat Lantas Polda NTB</p>
                <p>Jl. Langko No. 7, Mataram, Nusa Tenggara Barat</p>
                <p>Call Center TMC: (0370) 110 / WhatsApp: 0811-3800-110</p>
              </div>

              {/* Social Media Icons */}
              <div className="pt-3">
                <div className="text-xs font-semibold text-white mb-2.5">Media Sosial Resmi:</div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {/* Instagram */}
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-blue-600 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                  {/* Facebook */}
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-blue-600 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                  </a>
                  {/* WhatsApp */}
                  <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-emerald-600 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.124-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                  </a>
                  {/* X (Twitter) */}
                  <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-700 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  {/* Threads */}
                  <a href="https://threads.net" target="_blank" rel="noopener noreferrer" aria-label="Threads" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-700 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.186 24c-3.15 0-5.753-1.01-7.753-3.003-2.022-2.016-3.04-4.665-3.04-7.886 0-3.23 1.018-5.885 3.04-7.901 2-2.014 4.603-3.023 7.753-3.023 3.328 0 6.002 1.054 7.962 3.136 1.94 2.062 2.915 4.871 2.915 8.36 0 .426-.038.825-.113 1.196h-2.19c.057-.34.086-.704.086-1.085 0-2.812-.767-4.993-2.281-6.471-1.514-1.498-3.664-2.257-6.398-2.257-2.734 0-4.884.759-6.398 2.257-1.514 1.478-2.281 3.659-2.281 6.471 0 2.812.767 4.993 2.281 6.471 1.514 1.498 3.664 2.257 6.398 2.257 2.213 0 4.095-.544 5.586-1.603l1.458 1.478c-1.802 1.353-4.148 2.046-7.044 2.046zm2.464-7.462c-1.014.731-2.31 1.096-3.834 1.096-1.583 0-2.919-.481-3.955-1.424-1.018-.925-1.543-2.176-1.543-3.717 0-1.541.525-2.792 1.543-3.717 1.036-.943 2.372-1.424 3.955-1.424 1.524 0 2.82.365 3.834 1.096 1.056.766 1.631 1.838 1.745 3.245h-10.744c.151 1.565 1.346 2.684 3.167 2.684 1.144 0 2.072-.45 2.721-1.317l1.096 1.666z"/></svg>
                  </a>
                  {/* TikTok */}
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-700 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                  </a>
                  {/* YouTube */}
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-red-600 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Layanan Utama</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><a href="#layanan" className="hover:text-blue-400 transition-colors">Pendaftaran SIM Online</a></li>
                <li><a href="#layanan" className="hover:text-blue-400 transition-colors">Samsat & Pengesahan STNK</a></li>
                <li><a href="#layanan" className="hover:text-blue-400 transition-colors">Cek Status ETLE</a></li>
                <li><a href="#layanan" className="hover:text-blue-400 transition-colors">Pengaduan Kemacetan</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Tautan Cepat</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><a href="#beranda" className="hover:text-blue-400 transition-colors">Beranda Utama</a></li>
                <li><a href="#profil" className="hover:text-blue-400 transition-colors">Profil Pimpinan</a></li>
                <li><a href="#lalu-lintas" className="hover:text-blue-400 transition-colors">Peta Kondisi Jalan</a></li>
                <li><a href="#pengaduan" className="hover:text-blue-400 transition-colors">Formulir Laporan</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Darurat & Hotline</h4>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Layanan Bebas Pulsa 110</span>
                </div>
                <p className="text-[11px] text-slate-400">Siaga 24 jam untuk bantuan kecelakaan dan darurat lalu lintas di NTB.</p>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              &copy; 2026 Korlantas Polda Nusa Tenggara Barat. Seluruh hak cipta dilindungi undang-undang.
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-slate-400 transition-colors">Kebijakan Privasi</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Syarat Ketentuan</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Pusat Bantuan</a>
            </div>
          </div>
        </div>
      </footer>

      {/* SERVICE MODAL */}
      {activeServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button 
              onClick={() => setActiveServiceModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-950 border border-blue-800 flex items-center justify-center">
                {activeServiceModal.icon}
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400">{activeServiceModal.category}</span>
                <h3 className="text-xl font-bold text-white">{activeServiceModal.title}</h3>
              </div>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm mb-6">
              {activeServiceModal.desc}
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Persyaratan Dokumen:</h4>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {activeServiceModal.requirements.map((req: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Prosedur Pelayanan:</h4>
                <p className="text-xs text-slate-200 whitespace-pre-line bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                  {activeServiceModal.procedure}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button 
                onClick={() => setActiveServiceModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Tutup
              </button>
              <button 
                onClick={() => {
                  setActiveServiceModal(null);
                  showToast(`Mengarahkan ke sistem online ${activeServiceModal.title}...`);
                }}
                className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 shadow-lg"
              >
                Lanjutkan Proses
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NEWS MODAL */}
      {activeNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveNewsModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white z-10 bg-slate-900/80 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 rounded-xl overflow-hidden mb-6">
              <img src={activeNewsModal.image} alt={activeNewsModal.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            </div>

            <div className="flex items-center gap-3 text-xs text-blue-400 mb-2">
              <span className="bg-blue-900/40 px-2.5 py-1 rounded-full border border-blue-500/30">{activeNewsModal.category}</span>
              <span>&bull;</span>
              <span>{activeNewsModal.date}</span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">{activeNewsModal.title}</h3>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6 whitespace-pre-line">
              {activeNewsModal.content}
            </p>

            <div className="flex justify-end">
              <button 
                onClick={() => setActiveNewsModal(null)}
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 shadow-lg"
              >
                Tutup Berita
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
