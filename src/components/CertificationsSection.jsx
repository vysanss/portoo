import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Award,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Calendar,
  BadgeCheck,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const certifications = [
  {
    id: 'komdigi-data-scientist',
    title: 'Associate Data Scientist + Python - Nasional',
    issuer: 'Komdigi • Digital Talent Academy',
    date: '21 November 2026',
    credentialId: '21211993840-12554/DTA/BLSDM.Komdigi/2026',
    category: 'Data & AI',
    meta: '31 Jam Pelatihan',
    description:
      'Pelatihan nasional Digital Talent Scholarship 2026 mencakup Python, Math practice with Python, Pandas, Numpy, Scikit-Learn, Data Scraping, Eksplorasi Data, Data Cleansing, dan Data Annotation.',
    slides: [
      {
        src: '/certificates/komdigi-data-scientist-01.jpg',
        label: '01 · Sertifikat Pelatihan',
      },
      {
        src: '/certificates/komdigi-data-scientist-02.jpg',
        label: '02 · Daftar Materi & JP',
      },
    ],
  },
  {
    id: 'komdigi-ai-google',
    title: 'Pengenalan Dasar Artificial Intelligence - DEX - Google',
    issuer: 'Komdigi • Digital Talent Academy x Google',
    date: '21 November 2026',
    credentialId: '21212840840-687/DTA/BLSDM.Komdigi/2026',
    category: 'Data & AI',
    meta: '9 Jam Pelatihan',
    description:
      'Pelatihan nasional kolaborasi Komdigi dan Google mencakup kolaborasi dengan AI, cara kerja AI, perancangan prompt efektif, serta penggunaan AI secara bertanggung jawab.',
    slides: [
      {
        src: '/certificates/komdigi-ai-google-01.jpg',
        label: '01 · Sertifikat Pelatihan',
      },
      {
        src: '/certificates/komdigi-ai-google-02.jpg',
        label: '02 · Daftar Materi & JP',
      },
    ],
  },
  {
    id: 'komdigi-data-science-micro',
    title: 'Pengenalan Data Science & Pemanfaatannya di Berbagai Sektor',
    issuer: 'Komdigi • Micro Skill Digital Talent Scholarship',
    date: '21 November 2026',
    credentialId: '2299818850-48388/MS/BLSDM.Komdigi/2026',
    category: 'Data & AI',
    meta: '1 Jam Pelatihan',
    description:
      'Pelatihan Micro Skill DTS 2026 mengenai konsep Data Science, tugas dan peran Data Scientist, skill dasar, peluang, tantangan, serta perbedaan Data Science dan Data Analysis.',
    slides: [
      {
        src: '/certificates/komdigi-data-science-micro-01.jpg',
        label: '01 · Sertifikat Pelatihan',
      },
      {
        src: '/certificates/komdigi-data-science-micro-02.jpg',
        label: '02 · Daftar Materi & JP',
      },
    ],
  },
  {
    id: 'freecodecamp-rwd',
    title: 'Responsive Web Design — Developer Certification',
    issuer: 'freeCodeCamp',
    date: '14 Maret 2024',
    credentialId: 'fccf0f9a8fc-30d8-4d36-a1a7-fffd060e0877',
    category: 'Web Development',
    meta: '~300 Jam',
    verifyUrl:
      'https://freecodecamp.org/certification/fccf0f9a8fc-30d8-4d36-a1a7-fffd060e0877/responsive-web-design',
    description:
      'Sertifikasi developer freeCodeCamp yang merepresentasikan ~300 jam pembelajaran dan proyek desain antarmuka web responsif menggunakan HTML5 dan CSS3 modern.',
    slides: [
      {
        src: '/certificates/freecodecamp-rwd.jpg',
        label: '01 · Sertifikat Kelulusan',
      },
    ],
  },
  {
    id: 'coursera-wordpress',
    title: 'Build a Free Website with WordPress',
    issuer: 'Coursera Project Network',
    date: '31 Oktober 2026',
    credentialId: 'H3RBDMTZ1E03',
    category: 'Web Development',
    meta: 'Project Certificate',
    verifyUrl: 'https://coursera.org/verify/H3RBDMTZ1E03',
    description:
      'Sertifikat proyek terpandu Coursera dalam merancang, mengonfigurasi, dan mempublikasikan website fungsional menggunakan WordPress.',
    slides: [
      {
        src: '/certificates/coursera-wordpress.jpg',
        label: '01 · Project Certificate',
      },
    ],
  },
  {
    id: 'p2mw-2024',
    title: 'Program Pembinaan Mahasiswa Wirausaha (P2MW) 2024',
    issuer: 'Kemendikbudristek • Ditjen Diktiristek',
    date: 'Oktober – November 2024',
    credentialId: '7011/E2/KM.01.01/2024',
    category: 'Kewirausahaan',
    meta: 'Pendanaan Nasional',
    description:
      'Sertifikat dan surat apresiasi resmi Direktorat Pembelajaran dan Kemahasiswaan Kemendikbudristek atas partisipasi dan pendanaan nasional P2MW 2024 bersama Tim Kopi Cemplung.',
    slides: [
      {
        src: '/p2mw/sertif2.jpg',
        label: '01 · Sertifikat P2MW 2024',
      },
      {
        src: '/p2mw/sertif1.jpg',
        label: '02 · Surat Apresiasi Resmi',
      },
    ],
  },
  {
    id: 'eprt-telkom',
    title: 'EPrT® — English Proficiency Test (Skor 473)',
    issuer: 'Telkom University Language Center',
    date: '04 Juni 2026 (s.d. 04-06-2028)',
    credentialId: '18574/SPI3-A/BHS/2026',
    category: 'Bahasa',
    meta: 'CEFR Level B1',
    description:
      'Sertifikat kemampuan bahasa Inggris resmi Pusat Bahasa Telkom University dengan rincian Listening 46, Grammar 46, Reading 50 — Total Skor 473 (CEFR Level B1).',
    slides: [
      {
        src: '/certificates/eprt-telkom-01.jpg',
        label: '01 · Sertifikat Skor EPrT',
      },
      {
        src: '/certificates/eprt-telkom-02.jpg',
        label: '02 · Deskripsi Skor & CEFR',
      },
    ],
  },
];

const categories = ['Semua', 'Data & AI', 'Web Development', 'Kewirausahaan', 'Bahasa'];

const CertificationsSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedCert, setSelectedCert] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef(null);

  const filteredCerts =
    activeCategory === 'Semua'
      ? certifications
      : certifications.filter((cert) => cert.category === activeCategory);

  const openModal = (cert, initialSlide = 0) => {
    setSelectedCert(cert);
    setSlideIndex(initialSlide);
  };

  const closeModal = () => {
    setSelectedCert(null);
    setSlideIndex(0);
  };

  const handlePrevSlide = (e) => {
    if (e) e.stopPropagation();
    if (!selectedCert || selectedCert.slides.length <= 1) return;
    setSlideIndex((prev) => (prev - 1 + selectedCert.slides.length) % selectedCert.slides.length);
  };

  const handleNextSlide = (e) => {
    if (e) e.stopPropagation();
    if (!selectedCert || selectedCert.slides.length <= 1) return;
    setSlideIndex((prev) => (prev + 1) % selectedCert.slides.length);
  };

  // Keyboard navigation & ESC close when modal is open
  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft' && selectedCert.slides.length > 1) {
        setSlideIndex((prev) => (prev - 1 + selectedCert.slides.length) % selectedCert.slides.length);
      } else if (e.key === 'ArrowRight' && selectedCert.slides.length > 1) {
        setSlideIndex((prev) => (prev + 1) % selectedCert.slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  // Touch swipe support for mobile sliding inside modal
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !selectedCert || selectedCert.slides.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNextSlide();
      else handlePrevSlide();
    }
    touchStartX.current = null;
  };

  const currentSlide = selectedCert ? selectedCert.slides[slideIndex] || selectedCert.slides[0] : null;

  return (
    <section id="certifications" className="py-20 sm:py-28 px-4 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 -left-40 w-80 h-80 bg-violet-500/10 dark:bg-violet-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-violet-500/20 dark:border-violet-400/20 text-violet-600 dark:text-violet-400 text-xs sm:text-sm font-semibold mb-4">
            <BadgeCheck size={16} />
            <span>{t('Kredensial & Pelatihan Resmi')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            {t('Lisensi &')}{' '}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t('Sertifikasi')}
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full mx-auto mb-5" />
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t('Kumpulan sertifikat pelatihan nasional, pengembangan web, kewirausahaan P2MW, dan uji kompetensi bahasa. Klik kartu untuk melihat gambar penuh serta detail materi.')}
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/25'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/60'
              }`}
            >
              {t(cat)}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => {
              const hasMultiple = cert.slides.length > 1;
              return (
                <motion.div
                  layout
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-violet-300 dark:hover:border-violet-500/50 transition-all duration-300 flex flex-col"
                >
                  {/* Full Image Thumbnail Preview */}
                  <div
                    onClick={() => openModal(cert, 0)}
                    className="relative w-full aspect-[4/3] bg-slate-100 dark:bg-slate-950/70 p-3 flex items-center justify-center overflow-hidden cursor-pointer"
                  >
                    <img
                      src={cert.slides[0].src}
                      alt={t(cert.title)}
                      loading="lazy"
                      className="w-full h-full object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-500"
                    />

                    {/* Top Left Category Pill */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-200 shadow-sm border border-slate-200/70 dark:border-slate-700/70 backdrop-blur-sm">
                        {t(cert.category)}
                      </span>
                    </div>

                    {/* Top Right Multi-Slide Badge */}
                    {hasMultiple && (
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-violet-600/90 text-white shadow-sm backdrop-blur-sm">
                          <Layers size={11} />
                          {t('01 & 02 ({count} Hal)', { count: cert.slides.length })}
                        </span>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-semibold shadow-lg">
                        <Eye size={13} className="text-violet-600 dark:text-violet-400" />
                        {t(hasMultiple ? 'Lihat & Slide (01–02)' : 'Lihat Gambar Penuh')}
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-violet-600 dark:text-violet-400 mb-1.5">
                        <span className="truncate">{cert.issuer}</span>
                        <span className="flex-shrink-0 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]">
                          {t(cert.meta)}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {t(cert.title)}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 mb-3">
                        {t(cert.description)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <Calendar size={12} className="text-cyan-500 flex-shrink-0" />
                        {t(cert.date)}
                      </span>

                      <button
                        onClick={() => openModal(cert, 0)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors cursor-pointer"
                      >
                        <Award size={13} />
                        {t('Buka Pop-up')}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Full-View Lightbox Pop-up with Slide Support (01 & 02) ── */}
      <AnimatePresence>
        {selectedCert && currentSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[95vh] flex flex-col rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl"
            >
              {/* Modal Topbar */}
              <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-violet-500/10 text-violet-600 dark:text-violet-400">
                      {t(selectedCert.category)}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                      {selectedCert.issuer}
                    </span>
                    {selectedCert.slides.length > 1 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        {t('Halaman {page} / {total}', { page: slideIndex + 1, total: selectedCert.slides.length })}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                    {t(selectedCert.title)}
                  </h4>
                </div>

                <button
                  onClick={closeModal}
                  className="shrink-0 p-2 rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  aria-label={t('Tutup pop-up sertifikat')}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Full-Image Viewport */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative flex-1 min-h-0 bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-2 sm:p-5 overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide.src}
                    src={currentSlide.src}
                    alt={`${t(selectedCert.title)} - ${t(currentSlide.label)}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="max-h-[56vh] sm:max-h-[68vh] max-w-full w-auto h-auto object-contain rounded-lg shadow-xl select-none"
                  />
                </AnimatePresence>

                {/* Slide Arrows when 01 & 02 exist */}
                {selectedCert.slides.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevSlide}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/15 backdrop-blur-sm transition-all shadow-lg hover:scale-110 cursor-pointer"
                      aria-label={t('Slide sebelumnya')}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={handleNextSlide}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/15 backdrop-blur-sm transition-all shadow-lg hover:scale-110 cursor-pointer"
                      aria-label={t('Slide selanjutnya')}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Modal Footer: Slide Switcher + Details */}
              <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-4 bg-slate-50 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
                {/* 01 / 02 Slide Tabs if multiple pages */}
                {selectedCert.slides.length > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedCert.slides.map((slide, idx) => (
                        <button
                          key={slide.src}
                          onClick={() => setSlideIndex(idx)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            slideIndex === idx
                              ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-sm'
                              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-violet-400'
                          }`}
                        >
                          {t(slide.label)}
                        </button>
                      ))}
                    </div>
                    <span className="hidden sm:inline text-[11px] text-slate-400">
                      {t('Gunakan panah ← → atau geser untuk slide')}
                    </span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(selectedCert.description)}
                    </p>
                    {selectedCert.credentialId && (
                      <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-1 truncate">
                        {t('ID Kredensial: {id}', { id: selectedCert.credentialId })}
                      </p>
                    )}
                  </div>

                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-sm transition-colors"
                    >
                      {t('Verifikasi')}
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificationsSection;
