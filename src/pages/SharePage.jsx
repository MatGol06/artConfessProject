import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart, Copy, Check, ExternalLink, Share2,
  MessageCircle, Wand2, Link
} from 'lucide-react';

const SharePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const galleryId = location.state?.galleryId || 'demo';
  const receiverName = location.state?.receiverName || 'Someone Special';

  const galleryUrl = `${window.location.origin}/view/${galleryId}`;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(galleryUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`Hai! Aku ada sesuatu yang special untuk awak 💖\n\n${galleryUrl}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const shareTwitter = () => {
    const text = encodeURIComponent(`I made something special 🎨💖 #ArtGalleryOfYou`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(galleryUrl)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-pink/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-accent/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-lg w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-surface/90 backdrop-blur-xl rounded-3xl border border-primary-pink/40 shadow-[0_30px_80px_rgba(255,182,193,0.4)] p-8 md:p-12 text-center"
        >
          {/* Success icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_10px_30px_rgba(236,72,153,0.4)]"
          >
            <Heart size={36} fill="white" className="text-white" />
          </motion.div>

          <h1 className="text-3xl font-heading font-bold text-text-main mb-2">
            Gallery Berjaya Dibina! 🎉
          </h1>
          <p className="text-secondary-text mb-8">
            Gallery untuk <strong className="text-accent">{receiverName}</strong> sudah siap.
            Kongsi link di bawah kepada orang istimewa anda!
          </p>

          {/* URL Box */}
          <div className="bg-background rounded-2xl border border-primary-pink/40 p-4 mb-6 flex items-center gap-3">
            <div className="flex-1 text-left">
              <p className="text-xs text-secondary-text mb-0.5 font-medium">Link Gallery Anda</p>
              <p className="text-accent font-mono text-sm truncate">{galleryUrl}</p>
            </div>
            <button
              onClick={handleCopy}
              className="flex-shrink-0 flex items-center gap-1.5 bg-accent hover:bg-accent/90 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all hover:scale-105"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          {/* Share buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={shareWhatsApp}
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg"
            >
              <MessageCircle size={18} /> WhatsApp
            </button>
            <button
              onClick={shareTwitter}
              className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg"
            >
              <Link size={18} /> Twitter / X
            </button>
          </div>

          {/* View gallery button */}
          <button
            onClick={() => navigate(`/view/${galleryId}`)}
            className="w-full flex items-center justify-center gap-2 bg-primary-pink/30 hover:bg-primary-pink/50 text-accent font-bold py-3 rounded-2xl transition-all hover:-translate-y-0.5 border border-primary-pink/40 mb-4"
          >
            <ExternalLink size={18} /> Lihat Gallery Anda
          </button>

          {/* Create another */}
          <button
            onClick={() => navigate('/create')}
            className="w-full flex items-center justify-center gap-2 text-secondary-text hover:text-accent text-sm font-medium transition-colors"
          >
            <Wand2 size={16} /> Bina Gallery Lain
          </button>
        </motion.div>

        <p className="text-center text-secondary-text/50 text-xs mt-6">
          Simpan link ini! Link ini unik untuk gallery anda.
        </p>
      </div>
    </div>
  );
};

export default SharePage;
