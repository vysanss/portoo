import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Code2, Download, Lock, Minus, Square, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const websites = [
  {
    id: 'ecoscope',
    name: 'EcoScope Wonosobo',
    kind: 'Dashboard pertanian',
    url: 'https://ecoscopewonosobo-backup.vercel.app/',
    repo: 'https://github.com/vysanss/ecoscope_wonosobo',
    description:
      'Sistem monitoring pertanian Kabupaten Wonosobo yang menyatukan informasi cuaca, harga komoditas, dan risiko longsor dalam satu dashboard.',
    features: [
      'Peta interaktif analisis kemiringan lereng',
      'Prediksi cuaca per kecamatan',
      'Prediksi harga komoditas',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Python'],
    shots: [
      { label: 'Analisis Lereng', src: '/websites/ecoscope-lereng.webp' },
      { label: 'Dashboard', src: '/websites/ecoscope-dashboard.webp' },
    ],
    stage: 'from-emerald-200 via-teal-100 to-lime-100 dark:from-emerald-950 dark:via-teal-900/70 dark:to-slate-900',
    accent: 'text-emerald-700 dark:text-emerald-400',
    button: 'bg-emerald-700 hover:bg-emerald-800',
  },
  {
    id: 'satpolpp',
    name: 'Satpol PP Kota Tasikmalaya',
    kind: 'Website instansi · Kerja Praktik',
    url: 'https://kp-satpol-pp-tasik.site.je/',
    repo: 'https://github.com/vysanss/project-kp-satpol-pp',
    description:
      'Website profil dan informasi publik Satuan Polisi Pamong Praja Kota Tasikmalaya, dari profil organisasi sampai berita, dokumen, dan layanan.',
    features: [
      'Profil, struktur organisasi, dan tupoksi',
      'Berita, artikel, dan produk hukum',
      'Tampilan responsif di desktop dan ponsel',
    ],
    stack: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS'],
    shots: [
      { label: 'Beranda', src: '/websites/satpolpp-beranda.webp' },
      { label: 'Informasi & Layanan', src: '/websites/satpolpp-layanan.webp' },
    ],
    mobile: '/websites/satpolpp-mobile.webp',
    stage: 'from-blue-300 via-indigo-200 to-amber-100 dark:from-blue-950 dark:via-indigo-900/70 dark:to-slate-900',
    accent: 'text-blue-700 dark:text-blue-400',
    button: 'bg-blue-700 hover:bg-blue-800',
  },
  {
    id: 'dapoerfoto',
    name: 'dapoer foto',
    kind: 'Editor foto online',
    url: 'https://dapoerfoto.app/',
    repo: 'https://github.com/vysanss/dapoer_foto',
    description:
      'Editor foto gratis yang berjalan langsung di browser. Bisa untuk satu foto atau banyak sekaligus, tanpa daftar akun dan tanpa mengirim foto ke server.',
    features: [
      'Hapus latar belakang otomatis',
      'Potong bebas, atur cahaya, dan watermark',
      'Ekspor banyak foto sekaligus dalam satu ZIP',
    ],
    stack: ['React', 'TypeScript', 'Zustand', 'ONNX Runtime Web'],
    shots: [
      { label: 'Beranda', src: '/websites/dapoerfoto-beranda.webp' },
      { label: 'Editor', src: '/websites/dapoerfoto-editor.webp' },
    ],
    mobile: '/websites/dapoerfoto-mobile.webp',
    stage: 'from-red-300 via-orange-200 to-amber-200 dark:from-red-950 dark:via-orange-900/70 dark:to-slate-900',
    accent: 'text-red-700 dark:text-red-400',
    button: 'bg-red-700 hover:bg-red-800',
  },
  {
    // Aplikasi desktop: `windows` menggantikan `shots`, dan `url` menuju halaman unduhan.
    id: 'djendela',
    name: 'djendela',
    kind: 'Aplikasi Windows',
    url: 'https://github.com/vysanss/djendela/releases/latest',
    repo: 'https://github.com/vysanss/djendela',
    description:
      'Aplikasi Windows yang menampilkan layar dan suara iPhone atau Android di PC, tanpa perlu memasang aplikasi apa pun di HP.',
    features: [
      'iPhone lewat Wi-Fi (AirPlay)',
      'Android lewat kabel USB atau Wi-Fi, bisa dikontrol dengan mouse',
      'Layar penuh, selalu di atas aplikasi lain, dan screenshot',
    ],
    stack: ['C#', '.NET 10', 'WPF', 'scrcpy', 'UxPlay'],
    icon: '/websites/djendela-ikon.webp',
    windows: [
      { label: 'mode terang', src: '/websites/djendela-terang.webp', bar: 'bg-[#f3ead8] text-[#1d3b33]' },
      { label: 'mode gelap', src: '/websites/djendela-gelap.webp', bar: 'bg-[#1a2c28] text-[#f3ead8]' },
    ],
    stage: 'from-emerald-300 via-emerald-100 to-amber-200 dark:from-emerald-950 dark:via-emerald-900/70 dark:to-slate-900',
    accent: 'text-emerald-700 dark:text-emerald-400',
    button: 'bg-emerald-700 hover:bg-emerald-800',
  },
];

const Preview = ({ site, loading }) => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const shot = site.shots[active];
  const name = t(site.name);

  return (
    <div className={`rounded-3xl overflow-hidden bg-gradient-to-br ${site.stage} p-4 sm:p-6`}>
      <div className="relative">
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Buka website {name}', { name })}
          className="group block rounded-xl overflow-hidden bg-white shadow-2xl shadow-slate-900/25 ring-1 ring-slate-900/10 transition-transform duration-500 motion-safe:hover:-translate-y-1.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
        >
          <div className="flex items-center gap-3 px-3 sm:px-4 h-9 bg-slate-100 dark:bg-slate-800">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>
            <div className="flex items-center gap-1.5 min-w-0 flex-1 h-6 px-2.5 rounded-md bg-white dark:bg-slate-900 text-[11px] text-slate-600 dark:text-slate-300">
              <Lock size={10} className="flex-shrink-0" />
              <span className="truncate">{new URL(site.url).host}</span>
            </div>
            <ArrowUpRight size={15} className="flex-shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
            <AnimatePresence initial={false}>
              <motion.img
                key={shot.src}
                src={shot.src}
                alt={t('Tampilan halaman {page} di website {name}', { page: t(shot.label), name })}
                width={1440}
                height={900}
                loading={loading}
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </a>

        {site.mobile && (
          <div className="pointer-events-none absolute -right-1 sm:-right-3 -bottom-10 sm:-bottom-12 w-[21%] rounded-[1rem] sm:rounded-[1.4rem] bg-slate-900 p-1 sm:p-1.5 shadow-2xl shadow-slate-900/50">
            <img
              src={site.mobile}
              alt={t('Tampilan ponsel website {name}', { name })}
              width={520}
              height={1125}
              loading={loading}
              className="w-full h-auto rounded-[0.8rem] sm:rounded-[1.1rem]"
            />
          </div>
        )}
      </div>

      <div role="group" aria-label={t('Pilih halaman {name}', { name })} className={`mt-4 flex flex-wrap gap-2 ${site.mobile ? 'pr-[24%]' : ''}`}>
        {site.shots.map((item, i) => (
          <button
            key={item.src}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
              i === active
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'bg-white/60 text-slate-800 hover:bg-white dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/20'
            }`}
          >
            {t(item.label)}
          </button>
        ))}
      </div>
    </div>
  );
};

const AppPreview = ({ site, loading }) => {
  const { t } = useLanguage();

  return (
    <div className={`rounded-3xl overflow-hidden bg-gradient-to-br ${site.stage} p-4 sm:p-6 flex justify-center gap-[5%]`}>
      {site.windows.map((win) => (
        <div
          key={win.src}
          className="w-[42%] sm:w-[36%] rounded-lg overflow-hidden shadow-lg shadow-slate-900/25 ring-1 ring-slate-900/15"
        >
          <div className={`flex items-center gap-1 sm:gap-1.5 h-6 sm:h-8 px-2 sm:px-2.5 text-[10px] sm:text-[11px] ${win.bar}`} aria-hidden="true">
            <img src={site.icon} alt="" width={64} height={64} loading={loading} className="w-3.5 h-3.5" />
            <span className="flex-1 min-w-0 truncate">{site.name}</span>
            <Minus size={11} className="max-[359px]:hidden" />
            <Square size={9} className="sm:mx-1" />
            <X size={12} />
          </div>
          <img
            src={win.src}
            alt={t('Tampilan aplikasi {name}, {mode}', { name: site.name, mode: t(win.label) })}
            width={420}
            height={818}
            loading={loading}
            className="block w-full h-auto"
          />
        </div>
      ))}
    </div>
  );
};

const WebsiteSlide = ({ site, current, loading }) => {
  const { t } = useLanguage();

  return (
    <article
      inert={!current}
      className="w-full flex-shrink-0 snap-center snap-always px-3 grid lg:grid-cols-12 gap-6 lg:gap-10 items-center content-start"
    >
      <div className="min-w-0 lg:col-span-7">
        {site.windows ? <AppPreview site={site} loading={loading} /> : <Preview site={site} loading={loading} />}
      </div>

      <div className="min-w-0 lg:col-span-5">
        <p className={`text-sm font-semibold mb-2 ${site.accent}`}>{t(site.kind)}</p>
        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-balance mb-3">
          {t(site.name)}
        </h3>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          {t(site.description)}
        </p>
        <ul className="space-y-2 mb-4">
          {site.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
              <Check size={16} strokeWidth={3} className={`mt-0.5 flex-shrink-0 ${site.accent}`} />
              {t(feature)}
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">{site.stack.join(' · ')}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-colors ${site.button}`}
          >
            {site.windows ? (
              <>
                <Download size={16} /> {t('Unduh untuk Windows')}
              </>
            ) : (
              <>
                {t('Kunjungi website')} <ArrowUpRight size={16} />
              </>
            )}
          </a>
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Code2 size={16} /> {t('Lihat kode')}
          </a>
        </div>
      </div>
    </article>
  );
};

const WebsiteSlider = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  // Tujuan geser dari tombol; selama belum sampai, posisi scroll tidak mengubah slide aktif.
  const targetRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const near = useInView(trackRef, { once: true, margin: '600px 0px' });

  const goTo = (index) => {
    const track = trackRef.current;
    targetRef.current = index;
    setActive(index);
    track.scrollTo({ left: index * track.clientWidth, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  const handleScroll = () => {
    const { scrollLeft, clientWidth } = trackRef.current;
    const position = scrollLeft / clientWidth;
    if (targetRef.current !== null) {
      if (Math.abs(position - targetRef.current) < 0.02) targetRef.current = null;
      return;
    }
    setActive(Math.round(position));
  };

  const releaseTarget = () => {
    targetRef.current = null;
  };

  const arrow =
    'grid place-items-center w-11 h-11 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-colors enabled:cursor-pointer enabled:hover:bg-slate-100 dark:enabled:hover:bg-slate-800 disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="flex items-center justify-between gap-4 mb-5">
        <div role="group" aria-label={t('Pilih proyek')} className="hidden md:flex gap-6 min-w-0">
          {websites.map((site, i) => (
            <button
              key={site.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => goTo(i)}
              className={`py-2 border-b-2 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                i === active
                  ? 'border-violet-600 dark:border-violet-400 text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t(site.name)}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="md:sr-only min-w-0 truncate text-sm font-semibold text-slate-900 dark:text-white">
          <span className="mr-2 font-normal tabular-nums text-slate-500 dark:text-slate-400">
            {active + 1}/{websites.length}
          </span>
          {t(websites[active].name)}
        </p>
        <div className="flex flex-shrink-0 gap-2">
          <button type="button" aria-label={t('Proyek sebelumnya')} disabled={active === 0} onClick={() => goTo(active - 1)} className={arrow}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label={t('Proyek berikutnya')} disabled={active === websites.length - 1} onClick={() => goTo(active + 1)} className={arrow}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        onWheel={releaseTarget}
        onTouchStart={releaseTarget}
        className="relative -mx-3 flex overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {websites.map((site, i) => (
          <WebsiteSlide key={site.id} site={site} current={i === active} loading={near ? 'eager' : 'lazy'} />
        ))}
      </div>
    </motion.div>
  );
};

const WebsitesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="websites" className="py-20 sm:py-28 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">
            {t('Website & Aplikasi yang Saya Bangun')}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full mx-auto mb-4" />
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {t('Lihat cuplikannya, lalu coba sendiri.')}
          </p>
        </motion.div>

        <WebsiteSlider />
      </div>
    </section>
  );
};

export default WebsitesSection;
