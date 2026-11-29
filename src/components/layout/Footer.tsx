import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Calendar, Phone, Mail, Share2 } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { useLanguage } from '../../context/LanguageContext';
import { GaneshaMotif, MandalaDivider, FloralCorner } from '../common/Motifs';

export const Footer: React.FC = () => {
  const { language, t, text } = useLanguage();

  const whatsappShareText = encodeURIComponent(
    `💍 *Kuldeep & Vandana are getting married!*\n\n📅 Tuesday, 9th March 2027\n📍 Fazilnagar, Kushinagar\n🗺️ Location: https://maps.app.goo.gl/azUQ76UcAwgAsJ5J6\n\nYou're invited to celebrate with us 💖\nView the invitation & RSVP 👉 https://kuldeep-weds-vandana.vercel.app\n\n#KuldeepWedsVandana`
  );
  const whatsappShareUrl = `https://wa.me/?text=${whatsappShareText}`;

  return (
    <footer className="relative bg-royal-maroon-dark text-ivory pt-16 pb-12 overflow-hidden border-t-2 border-gold-champagne/40">
      {/* Decorative Floral Corners */}
      <div className="absolute top-0 left-0 opacity-25 pointer-events-none">
        <FloralCorner position="top-left" className="w-24 h-24 text-gold-champagne" />
      </div>
      <div className="absolute top-0 right-0 opacity-25 pointer-events-none">
        <FloralCorner position="top-right" className="w-24 h-24 text-gold-champagne" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          {/* Ganesha Motif */}
          <div className="flex justify-center mb-3">
            <GaneshaMotif className="w-14 h-14 text-gold-champagne/90" />
          </div>

          <p className="font-serif text-xs uppercase tracking-widest text-gold-light mb-1">
            With love &amp; blessings
          </p>

          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-gold-champagne mb-1">
            Kuldeep &amp; Vandana
          </h2>

          <p className="font-serif text-sm text-ivory/80 tracking-wide mt-1">
            {text(weddingConfig.general.displayDate)} • {text(weddingConfig.venue.city)}
          </p>

          <div className="inline-block px-4 py-1.5 rounded-full bg-gold-champagne/15 border border-gold-champagne/30 text-gold-light font-serif text-xs tracking-widest uppercase my-4">
            {weddingConfig.general.hashtag}
          </div>

          {/* Spread the joy with family & friends */}
          <div className="my-4">
            <p className="font-serif text-xs text-ivory/70 uppercase tracking-wider mb-2">
              Spread the joy with family &amp; friends
            </p>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-serif text-xs font-bold tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Share on WhatsApp</span>
            </a>
          </div>

          <MandalaDivider className="my-6 opacity-70" />
        </div>

        {/* Quick Links & Venues */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left py-6 border-y border-gold-champagne/20">
          {/* Col 1: Venues */}
          <div className="space-y-3">
            <h3 className="font-serif text-xs uppercase tracking-widest text-gold-light font-semibold">
              The Venues
            </h3>
            <div className="text-xs text-ivory/80 space-y-1.5">
              <p><strong className="text-gold-light">💍 Wedding:</strong> Fazilnagar, Kushinagar</p>
              <p><strong className="text-gold-light">🌼 Haldi &amp; Mehandi:</strong> Bardaha Bazar</p>
              <p><strong className="text-gold-light">🪔 Tilak &amp; Sangeet:</strong> Naurangia</p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-2">
            <h3 className="font-serif text-xs uppercase tracking-widest text-gold-light font-semibold">
              {language === 'hi' ? 'त्वरित लिंक' : 'Quick Navigation'}
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-ivory/80">
              <Link to="/invitation" className="hover:text-gold-light transition-colors">
                {t.nav.invitation}
              </Link>
              <Link to="/our-story" className="hover:text-gold-light transition-colors">
                {t.nav.ourStory}
              </Link>
              <Link to="/events" className="hover:text-gold-light transition-colors">
                {t.nav.events}
              </Link>
              <Link to="/gallery" className="hover:text-gold-light transition-colors">
                {t.nav.gallery}
              </Link>
              <Link to="/rsvp" className="hover:text-gold-light transition-colors">
                {t.nav.rsvp}
              </Link>
              <Link to="/location" className="hover:text-gold-light transition-colors">
                {t.nav.location}
              </Link>
            </div>
          </div>

          {/* Col 3: Assistance & Contact */}
          <div className="space-y-3">
            <h3 className="font-serif text-xs uppercase tracking-widest text-gold-light font-semibold">
              {t.common.contactUs}
            </h3>
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-ivory/80">
              <Phone className="w-4 h-4 text-gold-champagne shrink-0" />
              <a href={`tel:${weddingConfig.general.contactNumber}`} className="hover:text-gold-light">
                {weddingConfig.general.contactNumber}
              </a>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-ivory/80">
              <Mail className="w-4 h-4 text-gold-champagne shrink-0" />
              <a href={`mailto:${weddingConfig.general.contactEmail}`} className="hover:text-gold-light">
                {weddingConfig.general.contactEmail}
              </a>
            </div>
          </div>
        </div>

        {/* Made with love */}
        <div className="pt-8 text-center text-xs text-ivory/70 space-y-2">
          <p className="font-serif font-bold text-sm text-gold-light">
            Made with ❤ for our favourite people
          </p>
          <p className="font-hindi text-sm text-gold-light/90">
            ॥ मङ्गलम् भगवान् विष्णुः, मङ्गलम् गरुडध्वजः। मङ्गलम् पुण्डरीकाक्षः, मङ्गलाय तनो हरिः ॥
          </p>
          <p className="text-[11px] text-ivory/40">
            #KuldeepWedsVandana • Tuesday, 9th March 2027 • Kushinagar, Uttar Pradesh
          </p>
        </div>
      </div>
    </footer>
  );
};
