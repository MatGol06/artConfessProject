import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, User, Palette, ImageIcon,
  Music, Heart, Wand2, Sparkles
} from 'lucide-react';
import { createGallery } from '../lib/supabase';
import { THEMES } from '../data/galleryData';
import StepIndicator from '../components/wizard/StepIndicator';
import ThemePicker from '../components/wizard/ThemePicker';
import ImageUploader from '../components/wizard/ImageUploader';
import LivePreviewPanel from '../components/wizard/LivePreviewPanel';

// ============================================
// Initial Form State
// ============================================
const INITIAL_FORM = {
  receiver_name: '',
  sender_name: '',
  watermark_text: '',

  // Theme
  theme_name: 'pink-romance',
  theme_bg: '#FFF8FB',
  theme_surface: '#FFFFFF',
  theme_primary: '#F8BBD9',
  theme_accent: '#EC4899',
  theme_text: '#2D2D2D',

  // Room 1
  room_one_title: 'The First Sketch',
  room_one_text: '',
  room_one_image_url: null,

  // Room 2
  room_two_title: 'The Soundtrack',
  room_two_text: '',
  room_two_song_url: '',

  // Room 3
  room_three_quote1: '',
  room_three_quote2: '',
  room_three_image1_url: null,
  room_three_image2_url: null,
  room_three_image3_url: null,

  // Room 4
  room_four_title: 'A Letter For You',
  letter_salutation: '',
  letter_body: '',
  letter_highlight_bold: '',
  letter_highlight_italic: '',
  letter_ending: '',
  letter_sign_off: '',

  // Room 5
  confession_name: '',
  confession_text1: '',
  confession_text2: '',
};

// ============================================
// Helper: Input + Textarea
// ============================================
const Field = ({ label, hint, children }) => (
  <div className="space-y-1.5">
    {label && <label className="block text-sm font-bold text-secondary-text">{label}</label>}
    {hint && <p className="text-xs text-secondary-text/60">{hint}</p>}
    {children}
  </div>
);

const inputCls = `w-full bg-background border border-primary/40 rounded-xl px-4 py-3 
  text-text-main placeholder:text-secondary-text/40 focus:outline-none focus:ring-2 
  focus:ring-accent/50 transition-all font-body`;

// ============================================
// Step Components
// ============================================

const Step1 = ({ form, onChange }) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-heading font-bold text-text-main mb-1 flex items-center gap-2">
        <User size={22} className="text-accent" /> Siapa yang terlibat?
      </h2>
      <p className="text-secondary-text text-sm">Masukkan nama penerima dan nama anda.</p>
    </div>
    <Field label="Nama Penerima (Orang yang akan terima gallery ini)" hint="Contoh: Wawa, Sarah, Adam">
      <input
        type="text"
        name="receiver_name"
        value={form.receiver_name}
        onChange={onChange}
        placeholder="e.g. Wawa"
        required
        maxLength={30}
        className={inputCls}
      />
    </Field>
    <Field label="Nama Anda / Sign-off" hint="Nama yang akan terpapar di akhir surat">
      <input
        type="text"
        name="sender_name"
        value={form.sender_name}
        onChange={onChange}
        placeholder="e.g. An Ordinary Guy"
        required
        maxLength={50}
        className={inputCls}
      />
    </Field>
    <Field
      label="Watermark Text (Optional)"
      hint="Teks besar di latar belakang gallery. Default: nama penerima"
    >
      <input
        type="text"
        name="watermark_text"
        value={form.watermark_text}
        onChange={onChange}
        placeholder={form.receiver_name.toUpperCase() || 'GALLERY'}
        maxLength={10}
        className={inputCls}
      />
    </Field>
  </div>
);

const Step2 = ({ form, onThemeSelect }) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-heading font-bold text-text-main mb-1 flex items-center gap-2">
        <Palette size={22} className="text-accent" /> Pilih Tema Gallery
      </h2>
      <p className="text-secondary-text text-sm">Setiap tema ada warna dan suasana yang berbeza.</p>
    </div>
    <ThemePicker selectedTheme={form.theme_name} onSelect={onThemeSelect} />
  </div>
);

const Step3 = ({ form, onImageUpload }) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-heading font-bold text-text-main mb-1 flex items-center gap-2">
        <ImageIcon size={22} className="text-accent" /> Tambah Gambar
      </h2>
      <p className="text-secondary-text text-sm">Upload gambar untuk menghidupkan gallery anda.</p>
    </div>
    <div className="space-y-6">
      <ImageUploader
        label="Gambar Utama (Room 1 — The First Sketch)"
        hint="Gambar pertama yang dilihat oleh penerima"
        value={form.room_one_image_url}
        onUpload={onImageUpload}
        fieldName="room_one_image_url"
      />
      <div>
        <p className="text-sm font-bold text-secondary-text mb-3">
          Gambar Kenangan (Room 3 — Inspiration) — Pilih sehingga 3 gambar
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <ImageUploader
              key={n}
              label={`Gambar ${n}`}
              value={form[`room_three_image${n}_url`]}
              onUpload={onImageUpload}
              fieldName={`room_three_image${n}_url`}
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Step4 = ({ form, onChange }) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-heading font-bold text-text-main mb-1 flex items-center gap-2">
        <Music size={22} className="text-accent" /> Muzik & Kata-Kata
      </h2>
      <p className="text-secondary-text text-sm">Tambah lagu istimewa dan tulis kata-kata dari hati.</p>
    </div>

    {/* Soundtrack */}
    <div className="bg-surface/60 rounded-2xl border border-primary/30 p-5 space-y-4">
      <h3 className="font-bold text-text-main flex items-center gap-2">
        <Music size={18} className="text-accent" /> Room 2 — The Soundtrack
      </h3>
      <Field label="Link Lagu (YouTube)" hint="Salin link YouTube lagu kesayangan anda">
        <input
          type="url"
          name="room_two_song_url"
          value={form.room_two_song_url}
          onChange={onChange}
          placeholder="https://www.youtube.com/watch?v=..."
          className={inputCls}
        />
      </Field>
      <Field label="Ayat tentang lagu ini" hint="Ceritakan kenapa lagu ini bermakna">
        <textarea
          name="room_two_text"
          value={form.room_two_text}
          onChange={onChange}
          rows={3}
          placeholder="Lagu ini sentiasa mengingatkan aku tentang kamu..."
          className={`${inputCls} resize-none`}
        />
      </Field>
    </div>

    {/* Quotes */}
    <div className="bg-surface/60 rounded-2xl border border-primary/30 p-5 space-y-4">
      <h3 className="font-bold text-text-main flex items-center gap-2">
        <span className="text-accent">❝</span> Room 3 — Quotes Inspirasi
      </h3>
      <Field label="Quote 1" hint="Ayat yang menggambarkan perasaan anda">
        <textarea
          name="room_three_quote1"
          value={form.room_three_quote1}
          onChange={onChange}
          rows={2}
          placeholder={`"Your smile lights up the darkest rooms..."`}
          className={`${inputCls} resize-none`}
        />
      </Field>
      <Field label="Quote 2">
        <textarea
          name="room_three_quote2"
          value={form.room_three_quote2}
          onChange={onChange}
          rows={2}
          placeholder={`"You are my favorite thought."`}
          className={`${inputCls} resize-none`}
        />
      </Field>
    </div>

    {/* Letter */}
    <div className="bg-surface/60 rounded-2xl border border-primary/30 p-5 space-y-4">
      <h3 className="font-bold text-text-main flex items-center gap-2">
        <Heart size={18} className="text-accent" /> Room 4 — The Letter
      </h3>
      <Field label="Salutation" hint="Cara anda mula surat">
        <input
          type="text"
          name="letter_salutation"
          value={form.letter_salutation}
          onChange={onChange}
          placeholder={`Dear ${form.receiver_name || 'Wawa'},`}
          className={inputCls}
        />
      </Field>
      <Field label="Isi Surat" hint="Tulis dari hati. Boleh panjang!">
        <textarea
          name="letter_body"
          value={form.letter_body}
          onChange={onChange}
          rows={8}
          placeholder="Awak datang dalam hidup aku secara tiba-tiba..."
          className={`${inputCls} resize-none`}
        />
      </Field>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Ayat Highlight (Bold)" hint="Ayat utama yang tebal">
          <input
            type="text"
            name="letter_highlight_bold"
            value={form.letter_highlight_bold}
            onChange={onChange}
            placeholder="Aku suka awak."
            className={inputCls}
          />
        </Field>
        <Field label="Ayat Highlight (Italic)" hint="Ayat pendamping yang condong">
          <input
            type="text"
            name="letter_highlight_italic"
            value={form.letter_highlight_italic}
            onChange={onChange}
            placeholder="Lebih dari sekadar kawan."
            className={inputCls}
          />
        </Field>
      </div>
      <Field label="Penutup Surat">
        <textarea
          name="letter_ending"
          value={form.letter_ending}
          onChange={onChange}
          rows={3}
          placeholder="Aku tidak meminta jawapan hari ini..."
          className={`${inputCls} resize-none`}
        />
      </Field>
      <Field label="Sign-off (Tanda tangan)">
        <input
          type="text"
          name="letter_sign_off"
          value={form.letter_sign_off}
          onChange={onChange}
          placeholder={`— ${form.sender_name || 'Seorang yang biasa'}`}
          className={inputCls}
        />
      </Field>
    </div>
  </div>
);

const Step5 = ({ form, onChange }) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-heading font-bold text-text-main mb-1 flex items-center gap-2">
        <Heart size={22} className="text-accent" fill="currentColor" /> The Final Confession
      </h2>
      <p className="text-secondary-text text-sm">Ini adalah Room terakhir — pengakuan anda yang sebenar.</p>
    </div>

    <div className="bg-gradient-to-br from-accent/5 to-primary/20 rounded-2xl border border-accent/30 p-6 space-y-5">
      <Field
        label="Nama dalam Room Terakhir"
        hint="Nama yang muncul perlahan-lahan sebelum confession"
      >
        <input
          type="text"
          name="confession_name"
          value={form.confession_name}
          onChange={onChange}
          placeholder={`${form.receiver_name || 'Wawa'}...`}
          className={inputCls}
        />
      </Field>
      <Field label="Ayat Utama Confession">
        <input
          type="text"
          name="confession_text1"
          value={form.confession_text1}
          onChange={onChange}
          placeholder="Aku benar-benar suka awak."
          className={inputCls}
        />
      </Field>
      <Field label="Soalan / Ayat Penutup">
        <input
          type="text"
          name="confession_text2"
          value={form.confession_text2}
          onChange={onChange}
          placeholder="Mahukah awak jadi kekasih aku?"
          className={inputCls}
        />
      </Field>
    </div>

    {/* Final check */}
    <div className="bg-surface/60 rounded-2xl border border-primary/30 p-5">
      <h3 className="font-bold text-text-main mb-3">📋 Semakan Akhir</h3>
      <div className="space-y-2 text-sm">
        {[
          { label: 'Penerima', value: form.receiver_name },
          { label: 'Penghantar', value: form.sender_name },
          { label: 'Tema', value: THEMES.find(t => t.id === form.theme_name)?.name },
          { label: 'Gambar Utama', value: form.room_one_image_url ? '✅ Uploaded' : '⏭ Tiada' },
          { label: 'Lagu', value: form.room_two_song_url || '⏭ Tiada' },
          { label: 'Surat', value: form.letter_body ? '✅ Ada' : '⏭ Tiada' },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center">
            <span className="text-secondary-text">{label}</span>
            <span className="font-medium text-text-main truncate max-w-[60%] text-right">
              {value || '—'}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ============================================
// Main CreatePage Component
// ============================================
const CreatePage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const TOTAL_STEPS = 5;

  const currentTheme = THEMES.find((t) => t.id === form.theme_name) || THEMES[0];

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleThemeSelect = (theme) => {
    setForm((prev) => ({
      ...prev,
      theme_name: theme.id,
      theme_bg: theme.bg,
      theme_surface: theme.surface,
      theme_primary: theme.primary,
      theme_accent: theme.accent,
      theme_text: theme.text,
    }));
  };

  const handleImageUpload = (fieldName, url) => {
    setForm((prev) => ({ ...prev, [fieldName]: url }));
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      ...form,
      watermark_text: form.watermark_text || form.receiver_name.toUpperCase(),
      letter_salutation: form.letter_salutation || `Dear ${form.receiver_name},`,
      letter_sign_off: form.letter_sign_off || `— ${form.sender_name}`,
      confession_name: form.confession_name || `${form.receiver_name}...`,
    };

    const { data, error } = await createGallery(payload);

    if (error) {
      // Demo mode fallback: jika Supabase belum configured
      console.warn('Supabase error, using demo mode:', error.message);
      navigate('/share', { state: { galleryId: 'demo', receiverName: form.receiver_name } });
    } else {
      navigate('/share', { state: { galleryId: data.id, receiverName: form.receiver_name } });
    }

    setIsSubmitting(false);
  };

  const isStep1Valid = form.receiver_name.trim() && form.sender_name.trim();

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction < 0 ? 60 : -60, opacity: 0 }),
  };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden py-10 px-4 transition-colors duration-500"
      style={{ backgroundColor: currentTheme.bg }}
    >
      {/* Decorative blobs */}
      <div
        className="fixed top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-40"
        style={{ backgroundColor: currentTheme.primary }}
      />
      <div
        className="fixed bottom-[-10%] left-[-5%] w-[300px] h-[300px] rounded-full blur-[120px] pointer-events-none opacity-30"
        style={{ backgroundColor: currentTheme.accent }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-secondary-text hover:text-accent transition-colors mb-8 font-body font-medium"
        >
          <ArrowLeft size={18} /> Kembali ke Laman Utama
        </button>

        {/* Title */}
        <div className="text-center mb-8">
          <h1
            className="text-4xl md:text-5xl font-heading font-bold mb-2"
            style={{ color: currentTheme.text }}
          >
            Bina Gallery Anda
          </h1>
          <p className="text-secondary-text font-body">
            Langkah {step} dari {TOTAL_STEPS} — Ikut langkah demi langkah
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator currentStep={step} />

        {/* Main Layout: Form + Preview */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-8 items-start">
          {/* Form Area */}
          <div
            className="rounded-3xl border p-6 md:p-8 shadow-xl backdrop-blur-sm"
            style={{
              backgroundColor: `${currentTheme.surface}cc`,
              borderColor: currentTheme.primary,
            }}
          >
            <AnimatePresence mode="wait" custom={step}>
              <motion.div
                key={step}
                custom={step}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {step === 1 && <Step1 form={form} onChange={handleChange} />}
                {step === 2 && <Step2 form={form} onThemeSelect={handleThemeSelect} />}
                {step === 3 && <Step3 form={form} onImageUpload={handleImageUpload} />}
                {step === 4 && <Step4 form={form} onChange={handleChange} />}
                {step === 5 && <Step5 form={form} onChange={handleChange} />}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t" style={{ borderColor: currentTheme.primary }}>
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:-translate-x-1"
                style={{ color: currentTheme.accent }}
              >
                <ArrowLeft size={18} /> Sebelum
              </button>

              {step < TOTAL_STEPS ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={step === 1 && !isStep1Valid}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:translate-x-1 shadow-lg"
                  style={{ backgroundColor: currentTheme.accent }}
                >
                  Seterusnya <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white transition-all hover:scale-105 shadow-xl disabled:opacity-60"
                  style={{ backgroundColor: currentTheme.accent }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 size={20} />
                      Jana Gallery Saya!
                    </>
                  )}
                </button>
              )}
            </div>

            {submitError && (
              <p className="text-red-400 text-sm text-center mt-3">{submitError}</p>
            )}
          </div>

          {/* Live Preview Panel */}
          <div className="hidden xl:block sticky top-10">
            <div className="flex items-center gap-2 mb-3 text-secondary-text">
              <Sparkles size={16} className="text-accent" />
              <span className="text-sm font-medium">Live Preview</span>
            </div>
            <LivePreviewPanel formData={form} theme={currentTheme} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
