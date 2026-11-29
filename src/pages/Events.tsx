import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Navigation, Sun, Music, HeartHandshake, Crown, Gift } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { MandalaDivider } from '../components/common/Motifs';
import { motion } from 'framer-motion';

export const Events: React.FC = () => {
  const { language, t, text } = useLanguage();
  const [selectedEventId, setSelectedEventId] = useState<string>('all');

  // Map icon strings to Lucide components
  const getEventIcon = (name: string) => {
    switch (name) {
      case 'Gift': return <Gift className="w-6 h-6" />;
      case 'Sun': return <Sun className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Music': return <Music className="w-6 h-6" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6" />;
      case 'Crown': return <Crown className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  const createGoogleCalendarUrl = (ev: typeof weddingConfig.events[0]) => {
    const title = encodeURIComponent(ev.calendarEvent.title);
    const details = encodeURIComponent(`${ev.calendarEvent.description}\n\nVenue: ${text(ev.venue)}, ${text(ev.address)}\nDress Code: ${text(ev.dressCode)}`);
    const location = encodeURIComponent(ev.calendarEvent.location);
    const dates = `${ev.calendarEvent.startTime}/${ev.calendarEvent.endTime}`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  const downloadICS = (ev: typeof weddingConfig.events[0]) => {
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Royal Indian Wedding//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${ev.calendarEvent.title}`,
      `DESCRIPTION:${ev.calendarEvent.description}`,
      `LOCATION:${ev.calendarEvent.location}`,
      `DTSTART:${ev.calendarEvent.startTime}`,
      `DTEND:${ev.calendarEvent.endTime}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${ev.id}-ceremony.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredEvents = selectedEventId === 'all'
    ? weddingConfig.events
    : weddingConfig.events.filter(e => e.id === selectedEventId);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
      <div className="max-w-6xl mx-auto">
        {/* Header Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-widest font-semibold">
            {language === 'hi' ? 'मांगलिक कार्यकम विवरण' : 'Rituals & Festivities'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2">
            {language === 'hi' ? 'शुभ विवाह कार्यक्रम' : 'Wedding Itinerary'}
          </h1>
          <MandalaDivider className="my-4" />
          <p className="font-serif text-sm sm:text-base text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed">
            {language === 'hi'
              ? 'हल्दी की ताजगी से लेकर फेरों की पवित्र अग्नि तक, प्रत्येक मांगलिक समारोह में आपकी उपस्थिति सादर प्रार्थनीय है।'
              : 'Join us across three days of vibrant colors, traditional Vedic rituals, upbeat music, and heartfelt celebrations.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          <button
            onClick={() => setSelectedEventId('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-wider transition-all cursor-pointer ${
              selectedEventId === 'all'
                ? 'bg-royal-maroon text-gold-light shadow-md'
                : 'bg-white dark:bg-[#200812] text-royal-maroon-dark dark:text-ivory border border-gold-champagne/30 hover:border-gold-champagne'
            }`}
          >
            {language === 'hi' ? 'सभी कार्यक्रम' : 'All Events'}
          </button>
          {weddingConfig.events.map((ev) => (
            <button
              key={ev.id}
              onClick={() => setSelectedEventId(ev.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedEventId === ev.id
                  ? 'bg-royal-maroon text-gold-light shadow-md'
                  : 'bg-white dark:bg-[#200812] text-royal-maroon-dark dark:text-ivory border border-gold-champagne/30 hover:border-gold-champagne'
              }`}
            >
              {text(ev.name)}
            </button>
          ))}
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredEvents.map((ev, index) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white/80 dark:bg-[#1e0711]/90 rounded-3xl p-6 sm:p-8 border border-gold-champagne/40 shadow-royal hover:shadow-2xl transition-all relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Corner Ornament */}
              <div
                className="absolute top-0 right-0 w-24 h-24 pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity"
                style={{
                  background: `radial-gradient(circle at top right, ${ev.dressCodeColorHex}, transparent 70%)`,
                }}
              />

              <div>
                {/* Header with Icon & Time */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div
                    className="p-3 rounded-2xl text-white shadow-md flex items-center justify-center shrink-0 text-2xl"
                    style={{ backgroundColor: ev.dressCodeColorHex }}
                  >
                    {ev.emoji ? <span>{ev.emoji}</span> : getEventIcon(ev.iconName)}
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-gold-champagne/15 text-gold-dark dark:text-gold-light font-serif text-xs font-bold">
                      📅 {text(ev.displayDate)}
                    </span>
                    <p className="text-xs text-royal-maroon-dark/70 dark:text-ivory/70 font-serif mt-1 flex items-center justify-end gap-1">
                      <span>⏰ {text(ev.time)}</span>
                    </p>
                  </div>
                </div>

                {/* Titles with Step/Serial Badge */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light font-serif text-xs font-bold flex items-center justify-center border border-gold-champagne/40 shrink-0">
                    {index + 1}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-royal-maroon dark:text-gold-light">
                    {text(ev.name)}
                  </h3>
                </div>
                <p className="font-serif text-xs uppercase tracking-wider text-gold-dark dark:text-gold-champagne font-semibold mb-3">
                  {text(ev.subtitle)}
                </p>

                {/* Description */}
                <p className="text-sm text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed font-body mb-5">
                  {text(ev.description)}
                </p>

                {/* Venue & Dress Code Details */}
                <div className="space-y-2.5 pt-4 border-t border-gold-champagne/20 text-xs">
                  <div className="flex items-start gap-2 text-royal-maroon-dark/80 dark:text-ivory/80 font-serif">
                    <MapPin className="w-4 h-4 text-gold-champagne shrink-0 mt-0.5" />
                    <div>
                      <span className={`text-royal-maroon dark:text-gold-light ${ev.id === 'wedding' ? 'font-extrabold text-sm text-[#832844] dark:text-gold-champagne tracking-wide' : 'font-bold'}`}>
                        {text(ev.venue)}
                      </span>
                      <p className={`text-[11px] text-royal-maroon-dark/60 dark:text-ivory/60 ${ev.id === 'wedding' ? 'font-semibold text-royal-maroon-dark/90 dark:text-ivory/90' : ''}`}>
                        {text(ev.address)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-royal-maroon-dark/80 dark:text-ivory/80 font-serif">
                    <Sparkles className="w-4 h-4 text-gold-champagne shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-royal-maroon dark:text-gold-light">{t.common.dressCode}:</span>
                      <span className="italic">{text(ev.dressCode)}</span>
                      <span
                        className="w-3 h-3 rounded-full border border-black/10 shrink-0 inline-block shadow-sm"
                        style={{ backgroundColor: ev.dressCodeColorHex }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-gold-champagne/20 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={ev.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gold-champagne/60 text-royal-maroon dark:text-gold-light hover:bg-gold-champagne/15 text-xs font-serif font-bold uppercase tracking-wider transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-gold-champagne" />
                  <span>Location</span>
                </a>

                <div className="flex items-center gap-2">
                  <a
                    href={createGoogleCalendarUrl(ev)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gold-champagne hover:bg-gold-light text-royal-maroon-dark text-xs font-serif font-bold uppercase tracking-wider shadow-sm transition-all"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>+ Calendar</span>
                  </a>
                  <button
                    onClick={() => downloadICS(ev)}
                    title="Download .ics for Apple / Outlook"
                    className="p-2 rounded-full border border-gold-champagne/50 hover:bg-gold-champagne/15 text-royal-maroon dark:text-gold-light text-xs font-serif transition-colors cursor-pointer"
                  >
                    .ICS
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
