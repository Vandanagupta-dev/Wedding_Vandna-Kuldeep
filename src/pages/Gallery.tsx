import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Camera, Upload, ExternalLink, Copy, Check, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { MandalaDivider } from '../components/common/Motifs';
import { motion, AnimatePresence } from 'framer-motion';

export const Gallery: React.FC = () => {
  const { language, text } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [copiedAlbumLink, setCopiedAlbumLink] = useState(false);

  const albumUrl = weddingConfig.general.googleDriveAlbumUrl;

  const categories = [
    { id: 'all', label: language === 'hi' ? 'सभी छायाचित्र' : 'All Photos' },
    { id: 'pre-wedding', label: language === 'hi' ? 'प्री-वेडिंग' : 'Pre-Wedding' },
    { id: 'ceremony', label: language === 'hi' ? 'मांगलिक रस्में' : 'Ceremonies' },
    { id: 'candid', label: language === 'hi' ? 'सहज पल' : 'Candids' },
  ];

  const filteredPhotos = selectedCategory === 'all'
    ? weddingConfig.galleryPhotos
    : weddingConfig.galleryPhotos.filter((p) => p.category === selectedCategory);

  const openLightbox = (index: number) => {
    setActivePhotoIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
    document.body.style.overflow = 'auto';
  };

  const showNext = useCallback(() => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) => (prev! + 1) % filteredPhotos.length);
  }, [activePhotoIndex, filteredPhotos.length]);

  const showPrev = useCallback(() => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) => (prev! - 1 + filteredPhotos.length) % filteredPhotos.length);
  }, [activePhotoIndex, filteredPhotos.length]);

  const copyAlbumLink = async () => {
    try {
      await navigator.clipboard.writeText(albumUrl);
      setCopiedAlbumLink(true);
      setTimeout(() => setCopiedAlbumLink(false), 3000);
    } catch {
      setCopiedAlbumLink(true);
      setTimeout(() => setCopiedAlbumLink(false), 3000);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, showNext, showPrev]);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
      <div className="max-w-6xl mx-auto">
        {/* Header Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-widest font-semibold">
            {language === 'hi' ? 'यादों की धरोहर' : 'CAPTURE THE MOMENTS'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2">
            {language === 'hi' ? 'विवाह एलबम' : 'Wedding Album'}
          </h1>
          <MandalaDivider className="my-4" />
          <p className="font-serif text-sm sm:text-base text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed">
            {language === 'hi'
              ? 'खुशियों, हंसी और परंपराओं के कुछ अनमोल पल जिन्हें हम संजोकर रखते हैं।'
              : 'Glimpses into our laughter, rituals, and unforgettable memories captured together.'}
          </p>
        </div>

        {/* ================= GOOGLE DRIVE SHARE YOUR CLICKS SECTION ================= */}
        <div className="mb-14 p-6 sm:p-10 rounded-3xl bg-white/90 dark:bg-[#1f0710]/95 border-2 border-gold-champagne/50 shadow-royal relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-champagne/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-2xl mb-2">
                <span>📸</span>
                <span>💐</span>
                <span>🎉</span>
                <span>💃</span>
                <span>💍</span>
              </div>

              <span className="inline-block px-3.5 py-1 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light font-serif text-xs font-bold uppercase tracking-wider mb-2">
                ✦ Scan with your phone camera ✦
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-royal-maroon dark:text-gold-light mb-2">
                {language === 'hi' ? 'अपनी तस्वीरें और वीडियो साझा करें!' : 'Share your clicks!'}
              </h2>

              <p className="text-sm text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed font-body max-w-xl mb-5">
                {language === 'hi'
                  ? 'हर सहज मुस्कान, हर नृत्य का कदम, हर सेल्फी — हम इस उत्सव को आपकी नजरों से देखना चाहते हैं।'
                  : "Every candid smile, every dance move, every selfie — we'd love to see the celebrations through your eyes."}
              </p>

              {/* Feature Points */}
              <div className="space-y-2 text-xs sm:text-sm font-serif text-royal-maroon dark:text-gold-light mb-6">
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span>📲</span>
                  <span>{language === 'hi' ? 'क्यूआर कोड स्कैन करें या नीचे दिए गए बटन पर टैप करें' : 'Scan the QR code or tap the button below'}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span>🖼️</span>
                  <span>{language === 'hi' ? 'सभी रस्मों की तस्वीरें देखें' : 'Browse photos from all the ceremonies'}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span>⬆️</span>
                  <span>{language === 'hi' ? 'एल्बम में अपने फोटो और वीडियो अपलोड करें' : 'Upload your own pictures & videos to the album'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href={albumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold uppercase tracking-wider shadow-gold hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  <span>📷 {language === 'hi' ? 'एल्बम खोलें' : 'Open Album'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={copyAlbumLink}
                  className="px-5 py-3 rounded-full border border-gold-champagne/60 hover:bg-gold-champagne/15 text-royal-maroon dark:text-gold-light font-serif text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  {copiedAlbumLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gold-champagne" />}
                  <span>{copiedAlbumLink ? (language === 'hi' ? 'लिंक कॉपी हो गया!' : 'Link Copied!') : (language === 'hi' ? '🔗 लिंक कॉपी करें' : '🔗 Copy link')}</span>
                </button>
              </div>
            </div>

            {/* Right QR Code Box */}
            <div className="shrink-0 flex flex-col items-center p-5 rounded-2xl bg-ivory dark:bg-[#150409] border-2 border-gold-champagne/50 shadow-md">
              <div className="p-3 bg-white rounded-xl shadow-inner border border-gold-champagne/30">
                <QRCodeSVG
                  value={albumUrl}
                  size={140}
                  bgColor="#FFFFFF"
                  fgColor="#641C32"
                  level="M"
                />
              </div>
              <span className="font-serif text-[11px] font-bold text-royal-maroon dark:text-gold-light mt-3 tracking-wider uppercase">
                {language === 'hi' ? 'गूगल ड्राइव एल्बम' : 'Google Drive Album'}
              </span>
              <span className="text-[10px] text-royal-maroon-dark/60 dark:text-ivory/60 mt-0.5">
                #KuldeepWedsVandana
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-royal-maroon text-gold-light shadow-md'
                  : 'bg-white dark:bg-[#200812] text-royal-maroon-dark dark:text-ivory border border-gold-champagne/30 hover:border-gold-champagne'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Masonry / Adaptive Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              onClick={() => openLightbox(index)}
              className="break-inside-avoid rounded-2xl overflow-hidden border border-gold-champagne/30 shadow-royal hover:shadow-2xl relative group cursor-pointer bg-white dark:bg-[#1e0711]"
            >
              <img
                src={photo.thumbnail || photo.url}
                alt={text(photo.caption)}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-maroon-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-ivory">
                <span className="text-[10px] uppercase font-serif tracking-widest text-gold-light font-bold">
                  {photo.category}
                </span>
                <p className="font-serif text-sm font-semibold">{text(photo.caption)}</p>
                <div className="flex items-center gap-1 text-[11px] text-gold-champagne mt-1">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{language === 'hi' ? 'बड़ा देखें' : 'View Fullscreen'}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activePhotoIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
              onClick={closeLightbox}
            >
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white z-50 transition-colors cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50 transition-colors cursor-pointer"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50 transition-colors cursor-pointer"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div
                className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.img
                  key={filteredPhotos[activePhotoIndex].id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={filteredPhotos[activePhotoIndex].url}
                  alt={text(filteredPhotos[activePhotoIndex].caption)}
                  className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-gold-champagne/40"
                />

                <div className="text-center mt-4 text-ivory">
                  <p className="font-serif text-base sm:text-lg font-bold text-gold-light">
                    {text(filteredPhotos[activePhotoIndex].caption)}
                  </p>
                  <p className="text-xs text-white/60 font-serif mt-1">
                    {activePhotoIndex + 1} / {filteredPhotos.length}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
