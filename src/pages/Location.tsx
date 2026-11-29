import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, Calendar, Clock, Car, Home, Plane, Train, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { MandalaDivider } from '../components/common/Motifs';

export const Location: React.FC = () => {
  const { language, t, text } = useLanguage();
  const [activeVenueTab, setActiveVenueTab] = useState<'wedding' | 'haldiMehandi' | 'preWedding'>('wedding');

  const { wedding, haldiMehandi, preWedding } = weddingConfig.venues;

  const currentEmbedUrl = activeVenueTab === 'wedding' 
    ? wedding.mapEmbedUrl 
    : activeVenueTab === 'haldiMehandi' 
    ? haldiMehandi.mapEmbedUrl 
    : preWedding.mapEmbedUrl;

  const currentTabTitle = activeVenueTab === 'wedding'
    ? '📍 Fazilnagar (Wedding Venue)'
    : activeVenueTab === 'haldiMehandi'
    ? '🌼 Bardaha Bazar (Haldi & Mehandi)'
    : '🪔 Naurangia (Tilak & Sangeet)';

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
      <div className="max-w-6xl mx-auto">
        {/* Header Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-widest font-semibold">
            {language === 'hi' ? 'कहाँ पधारें' : 'WHERE'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2">
            {language === 'hi' ? 'विवाह स्थल' : 'The Venues'}
          </h1>
          <MandalaDivider className="my-4" />
          <p className="font-serif text-sm sm:text-base text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed">
            {language === 'hi'
              ? 'विवाह स्थल (फाजिलनगर), हल्दी एवं मेहंदी (बरदहा बाज़ार) और तिलक एवं संगीत (नौरंगिया) के मार्गों का विवरण नीचे दिया गया है।'
              : 'Details and directions to our wedding destination in Fazilnagar, Haldi & Mehandi in Bardaha Bazar, and Tilak & Sangeet in Naurangia, Kushinagar.'}
          </p>
        </div>

        {/* Venue Switcher Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          <button
            onClick={() => setActiveVenueTab('preWedding')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-serif font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeVenueTab === 'preWedding'
                ? 'bg-royal-maroon text-gold-light shadow-royal scale-105'
                : 'bg-white dark:bg-[#200812] text-royal-maroon-dark dark:text-ivory border border-gold-champagne/40 hover:border-gold-champagne'
            }`}
          >
            <span>🪔</span>
            <span>1st: {text(preWedding.tag)}</span>
          </button>

          <button
            onClick={() => setActiveVenueTab('haldiMehandi')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-serif font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeVenueTab === 'haldiMehandi'
                ? 'bg-royal-maroon text-gold-light shadow-royal scale-105'
                : 'bg-white dark:bg-[#200812] text-royal-maroon-dark dark:text-ivory border border-gold-champagne/40 hover:border-gold-champagne'
            }`}
          >
            <span>🌼</span>
            <span>2nd: {text(haldiMehandi.tag)}</span>
          </button>

          <button
            onClick={() => setActiveVenueTab('wedding')}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-serif font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeVenueTab === 'wedding'
                ? 'bg-royal-maroon text-gold-light shadow-royal scale-105'
                : 'bg-white dark:bg-[#200812] text-royal-maroon-dark dark:text-ivory border border-gold-champagne/40 hover:border-gold-champagne'
            }`}
          >
            <span>💍</span>
            <span>3rd: {text(wedding.tag)}</span>
          </button>
        </div>

        {/* Three Venue Cards in requested sequence: 1st Tilak & Sangeet, 2nd Haldi & Mehandi, 3rd Wedding */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* 1st Venue: Tilak & Sangeet (Naurangia) */}
          <div
            className={`rounded-3xl p-6 sm:p-7 border-2 transition-all flex flex-col justify-between ${
              activeVenueTab === 'preWedding'
                ? 'bg-white/95 dark:bg-[#220712] border-gold-champagne shadow-2xl ring-2 ring-gold-champagne/30'
                : 'bg-white/70 dark:bg-[#1a060d] border-gold-champagne/30 shadow-royal opacity-90'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-0.5 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light font-serif text-[10px] font-bold uppercase tracking-wider">
                  🪔 1st: {text(preWedding.tag)}
                </span>
                <span className="font-serif text-[11px] text-gold-dark dark:text-gold-champagne font-bold">
                  4 &amp; 8 Mar 2027
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-royal-maroon dark:text-gold-light mb-1">
                {text(preWedding.name)}
              </h2>
              <p className="font-serif text-xs text-gold-metallic dark:text-gold-champagne/90 font-semibold mb-3">
                {text(preWedding.city)}
              </p>

              <div className="p-3.5 rounded-2xl bg-ivory/60 dark:bg-[#18040a] border border-gold-champagne/20 mb-5 text-xs text-royal-maroon-dark/80 dark:text-ivory/80 space-y-1.5">
                <p className="font-serif font-bold text-royal-maroon dark:text-gold-champagne text-[11px] uppercase tracking-wider">
                  Ceremonies at Naurangia:
                </p>
                {preWedding.ceremonies.map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-1.5 rounded-lg bg-white/60 dark:bg-[#250813] border border-gold-champagne/20">
                    <span className="font-bold text-royal-maroon dark:text-gold-light">{c.name}</span>
                    <span className="text-[11px] text-royal-maroon-dark/70 dark:text-ivory/70 font-serif">{c.date} • {c.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gold-champagne/20 flex flex-col gap-2">
              <a
                href={preWedding.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-full border border-gold-champagne/60 hover:bg-gold-champagne/15 text-royal-maroon dark:text-gold-light font-serif text-xs font-bold tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-gold-champagne" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href={preWedding.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold tracking-wider text-center flex items-center justify-center gap-1.5 shadow-gold hover:shadow transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>🧭 Get Directions</span>
              </a>
            </div>
          </div>

          {/* 2nd Venue: Haldi & Mehandi (Bardaha Bazar) */}
          <div
            className={`rounded-3xl p-6 sm:p-7 border-2 transition-all flex flex-col justify-between ${
              activeVenueTab === 'haldiMehandi'
                ? 'bg-white/95 dark:bg-[#220712] border-gold-champagne shadow-2xl ring-2 ring-gold-champagne/30'
                : 'bg-white/70 dark:bg-[#1a060d] border-gold-champagne/30 shadow-royal opacity-90'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-0.5 rounded-full bg-gold-champagne text-royal-maroon-dark font-serif text-[10px] font-bold uppercase tracking-wider">
                  🌼 2nd: {text(haldiMehandi.tag)}
                </span>
                <span className="font-serif text-[11px] text-gold-dark dark:text-gold-champagne font-bold">
                  7 - 8 Mar 2027
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-royal-maroon dark:text-gold-light mb-1">
                {text(haldiMehandi.name)}
              </h2>
              <p className="font-serif text-xs text-gold-metallic dark:text-gold-champagne/90 font-semibold mb-3">
                {text(haldiMehandi.city)}
              </p>

              <div className="p-3.5 rounded-2xl bg-ivory/60 dark:bg-[#18040a] border border-gold-champagne/20 mb-5 text-xs text-royal-maroon-dark/80 dark:text-ivory/80 space-y-1.5">
                <p className="font-serif font-bold text-royal-maroon dark:text-gold-champagne text-[11px] uppercase tracking-wider">
                  Ceremonies at Shiv Marriage Hall, Fazilnagar:
                </p>
                {haldiMehandi.ceremonies.map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-1.5 rounded-lg bg-white/60 dark:bg-[#250813] border border-gold-champagne/20">
                    <span className="font-bold text-royal-maroon dark:text-gold-light">{c.name}</span>
                    <span className="text-[11px] text-royal-maroon-dark/70 dark:text-ivory/70 font-serif">{c.date} • {c.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gold-champagne/20 flex flex-col gap-2">
              <a
                href={haldiMehandi.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-full border border-gold-champagne/60 hover:bg-gold-champagne/15 text-royal-maroon dark:text-gold-light font-serif text-xs font-bold tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-gold-champagne" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href={haldiMehandi.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold tracking-wider text-center flex items-center justify-center gap-1.5 shadow-gold hover:shadow transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>🧭 Get Directions</span>
              </a>
            </div>
          </div>

          {/* 3rd Venue: Wedding Venue (Shiv Marriage Hall, Fazilnagar) */}
          <div
            className={`rounded-3xl p-6 sm:p-7 border-2 transition-all flex flex-col justify-between ${
              activeVenueTab === 'wedding'
                ? 'bg-white/95 dark:bg-[#220712] border-gold-champagne shadow-2xl ring-2 ring-gold-champagne/30'
                : 'bg-white/70 dark:bg-[#1a060d] border-gold-champagne/30 shadow-royal opacity-90'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-0.5 rounded-full bg-royal-maroon text-gold-light font-serif text-[10px] font-bold uppercase tracking-wider">
                  💍 3rd: {text(wedding.tag)}
                </span>
                <span className="font-serif text-[11px] text-gold-dark dark:text-gold-champagne font-bold">
                  {text(wedding.date)}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-extrabold text-royal-maroon dark:text-gold-light mb-1">
                {text(wedding.name)}
              </h2>
              <p className="font-serif text-xs text-gold-metallic dark:text-gold-champagne/90 font-semibold mb-3">
                {text(wedding.city)}
              </p>

              <div className="p-3.5 rounded-2xl bg-ivory/60 dark:bg-[#18040a] border border-gold-champagne/20 mb-5 text-xs text-royal-maroon-dark/80 dark:text-ivory/80 space-y-1.5">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gold-champagne shrink-0 mt-0.5" />
                  <span className="font-bold text-royal-maroon dark:text-gold-champagne">{text(wedding.address)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-royal-maroon dark:text-gold-light font-serif font-bold">
                  <Calendar className="w-3.5 h-3.5 text-gold-champagne shrink-0" />
                  <span>Tuesday, 9th March 2027 • 7:00 PM</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gold-champagne/20 flex flex-col gap-2">
              <a
                href={wedding.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-full border border-gold-champagne/60 hover:bg-gold-champagne/15 text-royal-maroon dark:text-gold-light font-serif text-xs font-bold tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-gold-champagne" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href={wedding.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold tracking-wider text-center flex items-center justify-center gap-1.5 shadow-gold hover:shadow transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>🧭 Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Map for Active Venue */}
        <div className="rounded-3xl overflow-hidden border-2 border-gold-champagne/60 shadow-royal relative min-h-[420px] bg-white mb-14">
          <div className="absolute top-4 left-4 z-10 px-4 py-1.5 rounded-full bg-royal-maroon text-gold-light text-xs font-serif font-bold shadow-md">
            {currentTabTitle}
          </div>
          <iframe
            src={currentEmbedUrl}
            title="Google Maps Venue Location"
            className="w-full h-full min-h-[420px] border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Parking & Travel Distances */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/80 dark:bg-[#1e0711]/90 rounded-3xl p-6 sm:p-8 border border-gold-champagne/30 shadow-royal">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-2xl bg-gold-champagne/20 text-gold-dark dark:text-gold-light">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-royal-maroon dark:text-gold-light">
                {language === 'hi' ? 'पार्किंग एवं सुरक्षा' : 'Parking & Vehicle Info'}
              </h3>
            </div>
            <p className="text-sm text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed font-body">
              {text(weddingConfig.venue.parkingInfo)}
            </p>
          </div>

          <div className="bg-white/80 dark:bg-[#1e0711]/90 rounded-3xl p-6 sm:p-8 border border-gold-champagne/30 shadow-royal">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-2xl bg-gold-champagne/20 text-gold-dark dark:text-gold-light">
                <Plane className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-royal-maroon dark:text-gold-light">
                {language === 'hi' ? 'हवाई अड्डा एवं रेलवे मार्ग' : 'Transit & Accessibility'}
              </h3>
            </div>
            <div className="space-y-2 text-sm text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed font-body">
              <p>✈️ {text(weddingConfig.venue.airportDistance)}</p>
              <p>🚆 {text(weddingConfig.venue.railwayDistance)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
