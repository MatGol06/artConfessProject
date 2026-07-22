import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Sparkles, Wand2, ImageIcon, Music, PenLine, Palette, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: <Palette size={22} />,
    title: 'Pilih Tema Cantik',
    desc: 'Lima tema eksklusif — dari Pink Romance hinggalah Dark Luxe. Sesuai dengan personaliti anda.',
  },
  {
    icon: <ImageIcon size={22} />,
    title: 'Upload Gambar Sendiri',
    desc: 'Tambah gambar kenangan anda ke dalam gallery. Drag & drop yang mudah.',
  },
  {
    icon: <Music size={22} />,
    title: 'Soundtrack Istimewa',
    desc: 'Letakkan link YouTube lagu yang bermakna. Penerima akan dengar sambil baca.',
  },
  {
    icon: <PenLine size={22} />,
    title: 'Tulis Dari Hati',
    desc: 'Tulis surat, quotes, dan confession dalam kata-kata anda sendiri.',
  },
  {
    icon: <Share2 size={22} />,
    title: 'Link Unik Untuk Dikongsi',
    desc: 'Dapat link peribadi yang boleh dihantar terus ke WhatsApp atau media sosial.',
  },
  {
    icon: <Heart size={22} fill="currentColor" />,
    title: 'Tanpa Coding Langsung',
    desc: 'Sepenuhnya no-code. Isi borang, jana gallery, dan hantar. Semudah itu.',
  },
];

const HOW_IT_WORKS = [
  { num: '01', title: 'Isi Maklumat', desc: 'Masukkan nama, pilih tema, tambah gambar dan lagu.' },
  { num: '02', title: 'Jana Gallery', desc: 'Dalam sekelip mata, gallery digital anda siap dijana.' },
  { num: '03', title: 'Kongsi Link', desc: 'Hantar link unik kepada orang istimewa anda.' },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  useEffect(() => {
    // Subtle parallax on mouse move
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      heroRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">

      {/* ========== NAVBAR ========== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary-pink/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart size={20} fill="currentColor" className="text-accent" />
            <span className="font-heading font-bold text-text-main text-lg">Art Gallery of You</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/view/demo')}
              className="hidden sm:flex items-center gap-1.5 text-sm text-secondary-text hover:text-accent transition-colors font-medium"
            >
              <Sparkles size={16} /> Lihat Demo
            </button>
            <button
              onClick={() => navigate('/create')}
              className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-lg hover:shadow-accent/30 transition-all hover:scale-105"
            >
              <Wand2 size={16} /> Bina Gallery
            </button>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-5%] right-[-5%] w-[600px] h-[600px] bg-primary-pink/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-5%] left-[-10%] w-[500px] h-[500px] bg-accent/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#EC4899_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div ref={heroRef} className="transition-transform duration-100 ease-out">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary-pink/30 border border-primary-pink/50 text-accent text-sm font-semibold px-4 py-2 rounded-full mb-8"
            >
              <Sparkles size={14} /> No-Code Gallery Builder
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-text-main leading-tight mb-6"
            >
              Bina Gallery Digital{' '}
              <span className="text-accent relative">
                Yang Menyentuh Hati
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 9 C50 3, 100 3, 150 6 C200 9, 250 9, 298 5" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5"/>
                </svg>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-secondary-text font-body mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Tukar perasaan anda menjadi pengalaman gallery digital yang interaktif dan indah.
              Tambah gambar, lagu, dan kata-kata anda sendiri — <strong className="text-text-main">tanpa perlu tahu coding</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button
                onClick={() => navigate('/create')}
                id="hero-create-btn"
                className="group flex items-center gap-3 bg-accent hover:bg-accent/90 text-white font-bold text-lg px-8 py-4 rounded-full shadow-[0_10px_40px_rgba(236,72,153,0.35)] hover:shadow-[0_15px_50px_rgba(236,72,153,0.5)] transition-all hover:-translate-y-1"
              >
                <Wand2 size={22} className="group-hover:rotate-12 transition-transform" />
                Bina Gallery Saya Sekarang
              </button>
              <button
                onClick={() => navigate('/view/demo')}
                id="hero-demo-btn"
                className="flex items-center gap-2 bg-primary-pink/30 hover:bg-primary-pink/50 text-accent font-bold text-lg px-8 py-4 rounded-full border border-primary-pink/40 transition-all hover:-translate-y-1"
              >
                <Sparkles size={20} /> Lihat Demo Gallery
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 text-sm text-secondary-text/60"
            >
              ✨ Free • Tanpa daftar • Siap dalam minit
            </motion.p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-10 bg-gradient-to-b from-accent/50 to-transparent" />
          <div className="w-2 h-2 rounded-full bg-accent/50" />
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="py-24 px-4 bg-surface/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-bold tracking-widest uppercase">Cara Kerja</span>
            <h2 className="text-4xl font-heading font-bold text-text-main mt-2">
              3 Langkah Mudah
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-pink/20 border border-primary-pink/40 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/10 group-hover:border-accent/40 transition-all duration-300">
                  <span className="font-heading font-black text-2xl text-accent">{step.num}</span>
                </div>
                <h3 className="font-bold text-lg text-text-main mb-2">{step.title}</h3>
                <p className="text-secondary-text text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-bold tracking-widest uppercase">Ciri-Ciri</span>
            <h2 className="text-4xl font-heading font-bold text-text-main mt-2">
              Semua Yang Anda Perlukan
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group bg-surface/80 backdrop-blur-sm rounded-2xl border border-primary-pink/30 p-6 hover:border-accent/40 hover:shadow-[0_10px_30px_rgba(236,72,153,0.12)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4 text-accent group-hover:bg-accent/20 transition-colors">
                  {feat.icon}
                </div>
                <h3 className="font-bold text-text-main mb-2">{feat.title}</h3>
                <p className="text-secondary-text text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-surface/80 backdrop-blur-md rounded-3xl border border-primary-pink/40 shadow-[0_20px_60px_rgba(255,182,193,0.3)] p-12 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-pink/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-[60px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

            <Heart size={40} fill="currentColor" className="mx-auto text-accent mb-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-main mb-4">
              Siap Untuk Mula?
            </h2>
            <p className="text-secondary-text mb-8 leading-relaxed">
              Cipta gallery digital anda sekarang. Percuma, mudah, dan penuh makna.
            </p>
            <button
              onClick={() => navigate('/create')}
              id="cta-create-btn"
              className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 text-white font-bold text-lg px-10 py-4 rounded-full shadow-[0_10px_40px_rgba(236,72,153,0.35)] hover:shadow-[0_15px_50px_rgba(236,72,153,0.5)] transition-all hover:-translate-y-1"
            >
              <Wand2 size={22} />
              Bina Gallery Sekarang — Percuma!
            </button>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="py-8 px-4 border-t border-primary-pink/20 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart size={16} fill="currentColor" className="text-accent" />
          <span className="font-heading font-bold text-text-main">Art Gallery of You</span>
        </div>
        <p className="text-secondary-text text-sm">
          Dibina dengan 💖 sebagai portfolio full-stack project.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
