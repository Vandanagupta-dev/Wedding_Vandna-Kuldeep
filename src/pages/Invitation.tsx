import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { QRCodeSVG } from 'qrcode.react';
import { Download, FileText, Share2, Copy, Check, Heart, Mail, Sparkles, MapPin, Calendar } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { GaneshaMotif, MandalaDivider, FloralCorner, KalashMotif } from '../components/common/Motifs';
import { AnimatedGanesha } from '../components/common/AnimatedGanesha';
import { motion, AnimatePresence } from 'framer-motion';

export const Invitation: React.FC = () => {
  const { language, t, text } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const invitationUrl = typeof window !== 'undefined' ? window.location.href : weddingConfig.general.invitationUrl;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(invitationUrl);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    } catch {
      // Fallback
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    }
  };

  const handleShareWhatsApp = () => {
    const shareText = encodeURIComponent(
      `💍 *Kuldeep & Vandana are getting married!*\n\n📅 Tuesday, 9th March 2027\n📍 Fazilnagar, Kushinagar\n🗺️ Location: https://maps.app.goo.gl/azUQ76UcAwgAsJ5J6\n\nYou're invited to celebrate with us 💖\nView the invitation & RSVP 👉 https://kuldeep-weds-vandana.vercel.app\n\n#KuldeepWedsVandana`
    );
    window.open(`https://api.whatsapp.com/send?text=${shareText}`, '_blank');
  };

  const downloadAsImage = async () => {
    if (!cardRef.current) return;
    try {
      setIsDownloading(true);
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFF9F0',
        logging: false,
      });
      const image = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `Kuldeep-weds-Vandana-Wedding-Invitation.png`;
      link.href = image;
      link.click();
    } catch (err) {
      console.error('Failed to export invitation image:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const downloadAsPDF = async () => {
    if (!cardRef.current) return;
    try {
      setIsDownloading(true);
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFF9F0',
        logging: false,
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Kuldeep-weds-Vandana-Wedding-Invitation.pdf`);
    } catch (err) {
      console.error('Failed to export invitation PDF:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
      <div className="max-w-4xl mx-auto">
        {/* Header Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-widest font-semibold">
            {language === 'hi' ? 'मांगलिक निमंत्रण पत्रिका' : 'Auspicious Digital Card'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2">
            {language === 'hi' ? 'शाही परिणय पत्रिका' : 'Royal Wedding Invitation'}
          </h1>
          <MandalaDivider className="my-4" />
          <p className="font-serif text-sm text-royal-maroon-dark/80 dark:text-ivory/80">
            {isOpen
              ? language === 'hi'
                ? 'नीचे दिए गए बटनों से पत्रिका डाउनलोड करें या परिवार संग साझा करें।'
                : 'Click below to download your invitation card in PDF or image format, or share with loved ones.'
              : language === 'hi'
              ? 'शाही लिफाफा खोलने के लिए सील (मोहर) पर क्लिक करें।'
              : 'Click on the royal royal wax seal or button to unseal your personalized wedding invitation.'}
          </p>
        </div>

        {/* Envelope & Invitation Reveal Container */}
        <div className="relative flex flex-col items-center">
          {!isOpen ? (
            /* ================= ENVELOPE (CLOSED) ================= */
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-lg aspect-[4/3] bg-royal-maroon text-ivory rounded-2xl shadow-2xl relative overflow-hidden flex flex-col items-center justify-center p-6 border-2 border-gold-champagne/60 cursor-pointer group"
              onClick={() => setIsOpen(true)}
            >
              {/* Pattern Background */}
              <div className="absolute inset-0 pattern-mandala opacity-15" />

              {/* Envelope Flap Lines */}
              <div className="absolute inset-0 border-[16px] border-royal-maroon-dark/60 pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-1/2 border-b-2 border-gold-champagne/40 transform -skew-y-6 origin-top-left opacity-30" />
              <div className="absolute top-0 left-0 right-0 h-1/2 border-b-2 border-gold-champagne/40 transform skew-y-6 origin-top-right opacity-30" />

              <FloralCorner position="top-left" className="absolute top-2 left-2 w-16 h-16 text-gold-champagne/70" />
              <FloralCorner position="top-right" className="absolute top-2 right-2 w-16 h-16 text-gold-champagne/70" />
              <FloralCorner position="bottom-left" className="absolute bottom-2 left-2 w-16 h-16 text-gold-champagne/70" />
              <FloralCorner position="bottom-right" className="absolute bottom-2 right-2 w-16 h-16 text-gold-champagne/70" />

              <div className="relative z-10 text-center flex flex-col items-center">
                <AnimatedGanesha size={85} showMantra={false} className="mb-2" />
                <span className="font-hindi text-gold-light text-sm font-semibold tracking-wider">
                  {text(weddingConfig.invitationWording.blessingHeader)}
                </span>
                <span className="font-serif text-xs uppercase tracking-[0.3em] text-ivory/80 mt-2">
                  {language === 'hi' ? 'सप्रेम निमंत्रण' : 'Royal Wedding Invitation'}
                </span>
                <h3 className="font-script text-4xl sm:text-5xl text-gold-champagne my-2">
                  {weddingConfig.couple.groom.nickname} &amp; {weddingConfig.couple.bride.nickname}
                </h3>

                {/* Wax Seal Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(true)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs uppercase tracking-widest font-bold shadow-gold flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'hi' ? 'पत्रिका खोलें' : 'Unseal Invitation'}</span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            /* ================= INVITATION CARD (OPENED) ================= */
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full flex flex-col items-center"
            >
              {/* Top Quick Actions Bar */}
              <div className="w-full max-w-2xl flex flex-wrap items-center justify-between gap-3 mb-6 p-3 rounded-2xl bg-white/70 dark:bg-[#200812]/80 backdrop-blur-md border border-gold-champagne/30 shadow-sm no-print">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-xs font-serif text-royal-maroon dark:text-gold-light hover:underline px-3 py-1.5"
                  >
                    &larr; {language === 'hi' ? 'लिफाफा बंद करें' : 'Close Envelope'}
                  </button>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={downloadAsImage}
                    disabled={isDownloading}
                    className="px-3.5 py-1.5 rounded-full bg-gold-champagne hover:bg-gold-light text-royal-maroon-dark text-xs font-serif font-bold tracking-wider flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isDownloading ? t.common.generating : t.common.downloadImage}</span>
                  </button>
                  <button
                    onClick={downloadAsPDF}
                    disabled={isDownloading}
                    className="px-3.5 py-1.5 rounded-full bg-royal-maroon hover:bg-royal-maroon-light text-gold-champagne text-xs font-serif font-bold tracking-wider flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{isDownloading ? t.common.generating : t.common.downloadPdf}</span>
                  </button>
                </div>
              </div>

              {/* The Royal Invitation Card View to be printed/downloaded */}
              <div
                ref={cardRef}
                id="printable-wedding-card"
                className="w-full max-w-2xl bg-[#FFF9F0] text-[#481222] p-8 sm:p-12 md:p-14 rounded-3xl shadow-2xl relative overflow-hidden border-[6px] border-[#D4AF75]"
              >
                {/* Dual Inset Gold Border */}
                <div className="absolute inset-2 sm:inset-3 border-2 border-[#D4AF75]/60 pointer-events-none" />
                <div className="absolute inset-4 sm:inset-5 border border-dashed border-[#D4AF75]/40 pointer-events-none" />

                {/* 4 Corner Ornaments */}
                <FloralCorner position="top-left" className="absolute top-4 left-4 w-16 sm:w-20 h-16 sm:h-20 text-[#D4AF75]" />
                <FloralCorner position="top-right" className="absolute top-4 right-4 w-16 sm:w-20 h-16 sm:h-20 text-[#D4AF75]" />
                <FloralCorner position="bottom-left" className="absolute bottom-4 left-4 w-16 sm:w-20 h-16 sm:h-20 text-[#D4AF75]" />
                <FloralCorner position="bottom-right" className="absolute bottom-4 right-4 w-16 sm:w-20 h-16 sm:h-20 text-[#D4AF75]" />

                {/* Card Content */}
                <div className="relative z-10 text-center flex flex-col items-center">
                  {/* Auspicious Ganesha */}
                  <GaneshaMotif className="w-16 h-16 sm:w-20 sm:h-20 text-[#D4AF75] mb-2" />
                  <p className="font-hindi text-[#832844] text-sm sm:text-base font-bold tracking-widest">
                    {text(weddingConfig.invitationWording.blessingHeader)}
                  </p>

                  <div className="my-3 flex items-center justify-center gap-2 text-xs font-serif text-[#B08848] uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-[#D4AF75]" />
                    <span>{language === 'hi' ? 'शुभ परिणय' : 'Shubh Vivah'}</span>
                    <span className="w-8 h-[1px] bg-[#D4AF75]" />
                  </div>

                  {/* Invitation Greeting */}
                  <div className="my-2 max-w-lg">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF75]/20 text-[#641C32] text-[11px] font-serif font-bold uppercase tracking-widest mb-1">
                      {language === 'hi' ? 'वधू पक्ष सादर निमंत्रण' : "Bride's Family Cordial Invitation"}
                    </span>
                    <p className="font-serif text-sm sm:text-base text-[#641C32] font-semibold tracking-wide mt-1">
                      {text(weddingConfig.invitationWording.invitationGreeting)}
                    </p>
                    <p className="font-serif italic text-xs sm:text-sm text-[#481222]/85 mt-1 leading-relaxed">
                      {text(weddingConfig.invitationWording.invitationBody)}
                    </p>
                  </div>

                  {/* Couple Names Big Script */}
                  <div className="my-6">
                    <h2 className="font-script text-5xl sm:text-6xl md:text-7xl text-[#641C32] leading-tight">
                      {weddingConfig.couple.groom.nickname}
                    </h2>
                    <div className="flex items-center justify-center gap-3 my-1">
                      <span className="w-12 h-[1px] bg-[#D4AF75]" />
                      <span className="font-script text-3xl sm:text-4xl text-[#D4AF75]">&amp;</span>
                      <span className="w-12 h-[1px] bg-[#D4AF75]" />
                    </div>
                    <h2 className="font-script text-5xl sm:text-6xl md:text-7xl text-[#641C32] leading-tight">
                      {weddingConfig.couple.bride.nickname}
                    </h2>
                  </div>

                  {/* Couple Details & Parents */}
                  <div className="grid grid-cols-2 gap-4 w-full max-w-md text-xs font-serif py-3.5 border-y border-[#D4AF75]/40 text-[#641C32]">
                    <div className="text-center">
                      <p className="font-bold text-base text-[#832844]">{text(weddingConfig.couple.groom.name)}</p>
                      <p className="text-[11px] text-[#481222]/85 mt-1 leading-snug">
                        <span className="font-semibold text-[#641C32]">{language === 'hi' ? 'सुपुत्र:' : 'Son of:'}</span><br />
                        {text(weddingConfig.couple.groom.parents)}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-base text-[#832844]">{text(weddingConfig.couple.bride.name)}</p>
                      <p className="text-[11px] text-[#481222]/85 mt-1 leading-snug">
                        <span className="font-semibold text-[#641C32]">{language === 'hi' ? 'सुपुत्री:' : 'Daughter of:'}</span><br />
                        {text(weddingConfig.couple.bride.parents)}
                      </p>
                    </div>
                  </div>

                  {/* Wedding Date & Venue Box */}
                  <div className="mt-6 p-4 rounded-xl bg-[#FAF4EB] border border-[#D4AF75]/60 w-full max-w-lg text-center">
                    <p className="font-serif text-xs uppercase tracking-widest text-[#B08848] font-bold">
                      {language === 'hi' ? 'पावन लग्न दिवस' : 'Auspicious Wedding Date'}
                    </p>
                    <p className="font-serif text-base sm:text-lg font-bold text-[#641C32] mt-0.5">
                      {text(weddingConfig.general.displayDate)}
                    </p>
                    <p className="font-serif text-xs text-[#481222]/90 mt-1">
                      {text(weddingConfig.venue.name)} • {text(weddingConfig.venue.sublocation)}
                    </p>
                    <p className="text-[11px] text-[#481222]/70 mt-0.5">
                      {text(weddingConfig.venue.address)}
                    </p>
                  </div>

                  {/* Bottom Blessing & Darshanabhilashi */}
                  <div className="mt-5 pt-3 border-t border-[#D4AF75]/40 w-full max-w-md text-center">
                    <p className="font-hindi text-xs sm:text-sm text-[#832844] font-semibold">
                      {language === 'hi' 
                        ? 'दर्शनाभिलाषी: समस्त स्वजन एवं मित्रगण (गुप्ता परिवार)' 
                        : 'With Best Compliments: All Relatives & Friends (Gupta Family)'}
                    </p>
                    <p className="font-hindi text-[11px] text-[#481222]/80 mt-1">
                      {language === 'hi'
                        ? 'स्वागताकांक्षी: श्रीमती कौशल्या देवी एवं श्री मुनीब गुप्ता'
                        : 'Warm Welcome: Smt. Kaushalya Devi & Shri Muneeb Gupta'}
                    </p>
                    <p className="font-hindi text-xs text-[#832844] font-semibold mt-2">
                      ॥ सुखिनो भवन्तु • परस्परं भावयन्तः श्रेयः परमवाप्स्यथ ॥
                    </p>
                  </div>

                  <p className="text-[11px] font-serif text-[#481222]/60 mt-2">
                    {text(weddingConfig.invitationWording.rsvpContact)}
                  </p>
                </div>
              </div>

              {/* Bottom Sharing & QR Code Section */}
              <div className="w-full max-w-2xl mt-10 p-6 rounded-3xl bg-white dark:bg-[#1f0710] border border-gold-champagne/40 shadow-royal">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  {/* QR Code */}
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-white shadow border border-gold-champagne/30">
                      <QRCodeSVG
                        value={invitationUrl}
                        size={85}
                        bgColor="#FFFFFF"
                        fgColor="#641C32"
                        level="M"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-royal-maroon dark:text-gold-light">
                        {language === 'hi' ? 'स्कैन कर पत्रिका खोलें' : 'Scan to Open Card'}
                      </h4>
                      <p className="text-xs text-royal-maroon-dark/70 dark:text-ivory/70 mt-0.5 leading-relaxed max-w-xs">
                        {language === 'hi'
                          ? 'अपने मोबाइल कैमरे से स्कैन कर डिजिटल पत्रिका सीधे फोन पर देखें।'
                          : 'Scan with your smartphone camera to view and carry this card instantly.'}
                      </p>
                    </div>
                  </div>

                  {/* Share Buttons */}
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={handleShareWhatsApp}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-serif text-xs font-bold tracking-wider flex items-center justify-center gap-1.5 shadow transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>{t.common.shareWhatsApp}</span>
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-full bg-gold-champagne hover:bg-gold-light text-royal-maroon-dark font-serif text-xs font-bold tracking-wider flex items-center justify-center gap-1.5 shadow transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      {isCopied ? <Check className="w-4 h-4 text-emerald-deep" /> : <Copy className="w-4 h-4" />}
                      <span>{isCopied ? t.common.linkCopied : t.common.copyLink}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
