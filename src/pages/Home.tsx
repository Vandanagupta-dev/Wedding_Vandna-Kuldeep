import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Heart, Sparkles, ArrowRight, ExternalLink, Camera, Navigation, Clock } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { CountdownTimer } from '../components/home/CountdownTimer';
import { GaneshaMotif, MandalaDivider, FloralCorner } from '../components/common/Motifs';
import { AnimatedGanesha } from '../components/common/AnimatedGanesha';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const { language, t, text } = useLanguage();

  const googleCalendarMainEventUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    'Kuldeep & Vandana - Royal Wedding'
  )}&dates=20270309T133000Z/20270309T203000Z&details=${encodeURIComponent(
    'The Wedding Ceremony of Kuldeep & Vandana at Fazilnagar, Kushinagar. #KuldeepWedsVandana'
  )}&location=${encodeURIComponent('Fazilnagar, Kushinagar, Uttar Pradesh')}`;

  return (
    <div className="relative overflow-hidden">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[92vh] sm:min-h-[95vh] flex items-center justify-center text-center px-4 pt-24 sm:pt-28 pb-14 sm:pb-16 overflow-hidden bg-[#1a060d]">
        {/* Background Image with Dark Royal Overlay - Perfectly Framed for Mobile & Desktop */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={weddingConfig.couple.coupleHeroPhoto}
            alt="Kuldeep and Vandana"
            className="w-full h-full object-cover object-[center_28%] sm:object-[center_35%] md:object-center filter brightness-[0.88] contrast-[1.05]"
          />
          {/* Multi-stage gradient overlay: lighter in center to clearly show faces, darker top & bottom for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-royal-maroon-dark/80 via-royal-maroon-dark/45 sm:via-royal-maroon-dark/60 to-[#1a060d]/95" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#1a060d]/40 to-[#1a060d]/85 pointer-events-none" />
          <div className="absolute inset-0 pattern-mandala opacity-10 pointer-events-none" />
        </div>

        {/* Decorative Floating Floral Corners */}
        <div className="absolute top-12 left-6 opacity-30 pointer-events-none hidden sm:block">
          <FloralCorner position="top-left" className="w-28 h-28 text-gold-champagne animate-float" />
        </div>
        <div className="absolute top-12 right-6 opacity-30 pointer-events-none hidden sm:block">
          <FloralCorner position="top-right" className="w-28 h-28 text-gold-champagne animate-float" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          {/* Ganesha Invocation with Divine Animation */}
          <div className="scale-85 sm:scale-100 origin-center">
            <AnimatedGanesha
              size={95}
              mantraText="॥ श्री गणेशाय नमः ॥"
              className="mb-1"
            />
          </div>

          {/* Subtitle / SAVE THE DATE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-2 sm:mt-4 mb-2 flex flex-col items-center gap-1.5"
          >
            <span className="inline-block px-4 sm:px-5 py-1 sm:py-1.5 rounded-full border border-gold-champagne/40 bg-gold-champagne/15 backdrop-blur-sm text-gold-light text-[11px] sm:text-sm font-serif tracking-[0.2em] sm:tracking-[0.25em] uppercase font-bold shadow-md">
              {language === 'hi' ? '॥ श्री गणेशाय नमः • शुभ विवाह ॥' : text(weddingConfig.general.saveTheDateText)}
            </span>
            <span className="text-gold-champagne font-serif text-xs sm:text-sm tracking-wider font-semibold drop-shadow">
              {language === 'hi' ? 'वधू पक्ष (लड़की वालों की ओर से सादर निमंत्रण)' : "Cordially Invited by Bride's Family"}
            </span>
          </motion.div>

          {/* Couple Names - Vandana & Kuldeep */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="font-script text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-ivory drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] leading-tight sm:leading-none my-1 sm:my-2"
          >
            <span className="text-gold-gradient">Vandana</span>
            <span className="text-gold-light mx-2 sm:mx-6 font-serif text-2xl sm:text-5xl">&amp;</span>
            <span className="text-gold-gradient">Kuldeep</span>
          </motion.h1>

          {/* Invitation Intro Sentence */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-serif italic text-xs sm:text-base text-ivory/95 max-w-xl mx-auto my-2 sm:my-3 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            {language === 'hi'
              ? 'श्रीमती कौशल्या देवी एवं श्री मुनीब गुप्ता अपनी सुपुत्री वंदना के शुभ विवाह अवसर पर आपको सपरिवार सादर आमंत्रित करते हैं।'
              : 'Smt. Kaushalya Devi & Shri Muneeb Gupta cordially invite you with family to celebrate the wedding of their daughter Vandana with Kuldeep.'}
          </motion.p>

          <MandalaDivider className="my-2 text-gold-champagne opacity-80" />

          {/* Date & Venue Tag */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-ivory/90 text-sm sm:text-base font-serif tracking-wide"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold-champagne" />
              <span>{text(weddingConfig.general.displayDate)}</span>
            </div>
            <span className="hidden sm:inline text-gold-champagne">•</span>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold-champagne shrink-0" />
              <span className="font-semibold text-gold-light tracking-wide">{text(weddingConfig.venue.city)}</span>
            </div>
          </motion.div>

          {/* Live Countdown Timer Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="w-full mt-6"
          >
            <div className="text-center mb-2">
              <span className="font-serif text-[11px] uppercase tracking-[0.25em] text-gold-champagne font-bold">
                COUNTING DOWN
              </span>
              <h3 className="font-serif text-sm font-semibold text-ivory/80 tracking-widest uppercase">
                The Big Day
              </h3>
            </div>
            <CountdownTimer />
          </motion.div>

          {/* Hero Quick CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8"
          >
            <Link
              to="/rsvp"
              className="px-6 sm:px-8 py-3 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs sm:text-sm font-bold uppercase tracking-wider shadow-gold hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>RSVP Now</span>
            </Link>

            <a
              href={googleCalendarMainEventUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-gold-champagne/80 text-ivory hover:bg-gold-champagne/15 font-serif text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-gold-champagne" />
              <span>📅 Add to Calendar</span>
            </a>

            <a
              href={weddingConfig.venue.mapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full border border-gold-champagne/50 text-ivory/90 hover:text-ivory hover:bg-gold-champagne/15 font-serif text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-gold-champagne" />
              <span>Location</span>
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[10px] uppercase font-serif tracking-widest text-gold-light mb-1">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-gold-champagne flex items-start justify-center p-1">
            <span className="w-1.5 h-2 bg-gold-champagne rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ================= WELCOME MESSAGE SECTION ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#1a060d] relative">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold">
            {language === 'hi' ? 'हार्दिक आमंत्रण' : 'Cordial Invitation'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2 mb-4">
            {text(weddingConfig.general.title)}
          </h2>
          <MandalaDivider className="my-6" />

          <p className="font-serif italic text-base sm:text-lg md:text-xl text-royal-maroon-dark/90 dark:text-ivory/90 leading-relaxed max-w-3xl mx-auto">
            &ldquo;{text(weddingConfig.invitationWording.invitationGreeting)} {text(weddingConfig.invitationWording.invitationBody)}&rdquo;
          </p>

          <p className="font-serif text-sm sm:text-base text-royal-maroon/80 dark:text-gold-light/80 mt-6 max-w-2xl mx-auto">
            {text(weddingConfig.invitationWording.closingNote)}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
            <div className="text-center p-4 rounded-xl border border-gold-champagne/40 bg-gold-champagne/10 max-w-xs w-full">
              <span className="inline-block px-3 py-0.5 rounded-full bg-gold-champagne text-royal-maroon-dark text-[10px] font-bold uppercase tracking-wider mb-1">
                {language === 'hi' ? 'निमंत्रक (वधू पक्ष)' : "Host (Bride's Side)"}
              </span>
              <p className="font-serif font-bold text-base text-royal-maroon dark:text-gold-light">
                {text(weddingConfig.couple.bride.parents)}
              </p>
              <p className="text-xs text-royal-maroon-dark/70 dark:text-ivory/70 font-serif mt-0.5">
                {language === 'hi' ? 'वंदना के माता-पिता' : "Parents of Vandana"}
              </p>
            </div>
            <span className="hidden sm:inline w-2 h-2 rounded-full bg-gold-champagne" />
            <div className="text-center p-4 rounded-xl border border-gold-champagne/30 bg-gold-champagne/5 max-w-xs w-full">
              <span className="inline-block px-3 py-0.5 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-champagne text-[10px] font-bold uppercase tracking-wider mb-1">
                {language === 'hi' ? 'वर पक्ष' : "Groom's Side"}
              </span>
              <p className="font-serif font-bold text-base text-royal-maroon dark:text-gold-light">
                {text(weddingConfig.couple.groom.parents)}
              </p>
              <p className="text-xs text-royal-maroon-dark/70 dark:text-ivory/70 font-serif mt-0.5">
                {language === 'hi' ? 'कुलदीप के माता-पिता' : "Parents of Kuldeep"}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <span className="inline-block px-5 py-2 rounded-full bg-gold-champagne/15 border border-gold-champagne/30 text-gold-dark dark:text-gold-light font-serif text-xs font-bold tracking-widest uppercase">
              {weddingConfig.general.hashtag}
            </span>
          </div>
        </div>
      </section>

      {/* ================= EVENTS SUMMARY: JOIN US FOR Wedding Festivities ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blush-light/50 dark:bg-[#200812] relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-[0.25em] font-bold">
              JOIN US FOR
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-royal-maroon dark:text-gold-light font-bold mt-1">
              {language === 'hi' ? 'शुभ विवाह कार्यक्रम' : 'Wedding Festivities'}
            </h2>
            <MandalaDivider className="my-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {weddingConfig.events.map((event, index) => (
              <div
                key={event.id}
                className="bg-white dark:bg-[#1e0711] rounded-2xl p-6 border border-gold-champagne/30 shadow-royal hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-serif text-gold-dark dark:text-gold-champagne font-bold mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light text-[11px] font-bold flex items-center justify-center border border-gold-champagne/40">
                        {index + 1}
                      </span>
                      <span className="text-2xl">{event.emoji}</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-gold-champagne/15 text-gold-dark dark:text-gold-light font-serif text-xs">
                      {text(event.displayDate)}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-royal-maroon dark:text-gold-light mb-1">
                    {text(event.name)}
                  </h3>

                  <div className="space-y-1.5 text-xs text-royal-maroon-dark/80 dark:text-ivory/80 my-3 font-serif">
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold-champagne" />
                      <span>{text(event.time)}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-champagne shrink-0" />
                      <span className={event.id === 'wedding' ? 'font-extrabold text-royal-maroon dark:text-gold-light tracking-wide' : ''}>
                        {text(event.venue)}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <span className="font-semibold text-gold-dark dark:text-gold-champagne">Dress code:</span>
                      <span className="italic">{text(event.dressCode)}</span>
                    </p>
                  </div>

                  <p className="text-xs text-royal-maroon-dark/70 dark:text-ivory/70 leading-relaxed font-body mb-4">
                    {text(event.description)}
                  </p>
                </div>

                <div className="pt-3 border-t border-gold-champagne/20 flex items-center justify-between text-xs font-serif font-bold">
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-royal-maroon dark:text-gold-light hover:underline flex items-center gap-1"
                  >
                    <MapPin className="w-3 h-3 text-gold-champagne" />
                    <span>Location</span>
                  </a>

                  <a
                    href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                      `Kuldeep & Vandana - ${event.name.en}`
                    )}&dates=${event.calendarEvent.startTime}/${event.calendarEvent.endTime}&location=${encodeURIComponent(
                      event.calendarEvent.location
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-dark dark:text-gold-champagne hover:underline"
                  >
                    + Calendar
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-royal-maroon dark:bg-royal-maroon-light text-gold-champagne font-serif text-xs sm:text-sm uppercase tracking-widest font-bold shadow-royal hover:scale-105 active:scale-95 transition-all"
            >
              <span>{language === 'hi' ? 'सभी कार्यक्रमों का विवरण' : 'View Full Event Itinerary'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHERE: THE VENUES SECTION ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-[0.25em] font-bold">
              WHERE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-royal-maroon dark:text-gold-light font-bold mt-1">
              {language === 'hi' ? 'विवाह स्थल' : 'The Venues'}
            </h2>
            <MandalaDivider className="my-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1st Venue: Tilak & Sangeet Venue - Naurangia */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1e0711] border-2 border-gold-champagne/40 shadow-royal flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light font-serif text-[11px] font-bold uppercase tracking-wider inline-block">
                    🪔 1st: Tilak &amp; Sangeet
                  </span>
                  <span className="w-5 h-5 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light text-xs font-bold flex items-center justify-center border border-gold-champagne/40">
                    1
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-royal-maroon dark:text-gold-light mb-1">
                  Naurangia
                </h3>
                <p className="text-xs text-gold-dark dark:text-gold-champagne font-semibold font-serif mb-2">
                  Naurangia, Kushinagar
                </p>
                <div className="space-y-1 text-xs text-royal-maroon-dark/70 dark:text-ivory/70 font-serif mb-4">
                  <p>🪔 <strong>Tilak:</strong> 4 Mar 2027 • 6:00 PM</p>
                  <p>🎶 <strong>Sangeet:</strong> 8 Mar 2027 • 7:00 PM</p>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-gold-champagne/20">
                <a
                  href={weddingConfig.venues.preWedding.mapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 text-center rounded-full border border-gold-champagne/60 text-royal-maroon dark:text-gold-light font-serif text-xs font-bold hover:bg-gold-champagne/10 transition-colors"
                >
                  Open in Google Maps
                </a>
                <a
                  href={weddingConfig.venues.preWedding.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 text-center rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold shadow transition-all"
                >
                  🧭 Get Directions
                </a>
              </div>
            </div>

            {/* 2nd Venue: Haldi & Mehandi Venue - Shiv Marriage Hall */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1e0711] border-2 border-gold-champagne/40 shadow-royal flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-gold-champagne text-royal-maroon-dark font-serif text-[11px] font-bold uppercase tracking-wider inline-block">
                    🌼 2nd: Haldi &amp; Mehandi
                  </span>
                  <span className="w-5 h-5 rounded-full bg-gold-champagne text-royal-maroon-dark text-xs font-bold flex items-center justify-center border border-gold-champagne/40">
                    2
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-royal-maroon dark:text-gold-light mb-1">
                  Shiv Marriage Hall
                </h3>
                <p className="text-xs text-gold-dark dark:text-gold-champagne font-semibold font-serif mb-2">
                  Fazilnagar, Kushinagar
                </p>
                <div className="space-y-1 text-xs text-royal-maroon-dark/70 dark:text-ivory/70 font-serif mb-4">
                  <p>🌼 <strong>Haldi:</strong> 7 Mar 2027 • 10:00 AM</p>
                  <p>🌿 <strong>Mehandi:</strong> 8 Mar 2027 • 12:00 PM</p>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-gold-champagne/20">
                <a
                  href={weddingConfig.venues.haldiMehandi.mapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 text-center rounded-full border border-gold-champagne/60 text-royal-maroon dark:text-gold-light font-serif text-xs font-bold hover:bg-gold-champagne/10 transition-colors"
                >
                  Open in Google Maps
                </a>
                <a
                  href={weddingConfig.venues.haldiMehandi.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 text-center rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold shadow transition-all"
                >
                  🧭 Get Directions
                </a>
              </div>
            </div>

            {/* 3rd Venue: Wedding Venue - Shiv Marriage Hall, Fazilnagar */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1e0711] border-2 border-gold-champagne/60 shadow-royal flex flex-col justify-between ring-1 ring-gold-champagne/30">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-royal-maroon text-gold-light font-serif text-[11px] font-bold uppercase tracking-wider inline-block">
                    💍 3rd: Wedding Venue
                  </span>
                  <span className="w-5 h-5 rounded-full bg-royal-maroon text-gold-light text-xs font-bold flex items-center justify-center border border-gold-champagne/60">
                    3
                  </span>
                </div>
                <h3 className="font-serif text-xl font-extrabold text-royal-maroon dark:text-gold-light mb-1">
                  Shiv Marriage Hall
                </h3>
                <p className="text-xs text-gold-dark dark:text-gold-champagne font-bold font-serif mb-2">
                  Fazilnagar, Kushinagar
                </p>
                <p className="text-xs text-royal-maroon-dark/70 dark:text-ivory/70 font-serif mb-4">
                  Tuesday, 9th March 2027 • 7:00 PM
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-gold-champagne/20">
                <a
                  href={weddingConfig.venues.wedding.mapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 text-center rounded-full border border-gold-champagne/60 text-royal-maroon dark:text-gold-light font-serif text-xs font-bold hover:bg-gold-champagne/10 transition-colors"
                >
                  Open in Google Maps
                </a>
                <a
                  href={weddingConfig.venues.wedding.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 text-center rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold shadow transition-all"
                >
                  🧭 Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CAPTURE THE MOMENTS: WEDDING ALBUM CALLOUT ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-royal-maroon-dark text-ivory relative overflow-hidden">
        <div className="absolute inset-0 pattern-mandala opacity-15" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="text-3xl mb-2">📸 💐 🎉 💃 💍</div>
          <span className="font-serif text-xs uppercase tracking-[0.25em] text-gold-light font-bold">
            CAPTURE THE MOMENTS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gold-champagne font-bold my-3">
            Wedding Album
          </h2>
          <p className="font-serif text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed mb-6">
            Share your clicks! Every candid smile, every dance move, every selfie — we&apos;d love to see the celebrations through your eyes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={weddingConfig.general.googleDriveAlbumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs sm:text-sm uppercase tracking-widest font-bold shadow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>📷 Open Album</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/gallery"
              className="px-8 py-3.5 rounded-full border border-gold-champagne text-ivory hover:bg-gold-champagne/15 font-serif text-xs sm:text-sm uppercase tracking-widest font-bold transition-all"
            >
              View Photo Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
