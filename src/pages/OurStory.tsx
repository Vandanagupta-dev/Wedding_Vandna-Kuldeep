import React from 'react';
import { Heart, Calendar, MapPin, Sparkles, Quote } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { MandalaDivider, FloralCorner } from '../components/common/Motifs';
import { motion } from 'framer-motion';

export const OurStory: React.FC = () => {
  const { language, text } = useLanguage();

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-widest font-semibold">
            {language === 'hi' ? 'हमारी अनूठी दास्तान' : 'How It All Began'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2">
            {language === 'hi' ? 'हमारी प्रेम कहानी' : 'Our Story & Journey'}
          </h1>
          <MandalaDivider className="my-4" />
          <p className="font-serif italic text-base sm:text-lg text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed">
            &ldquo;In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.&rdquo;
          </p>
        </div>

        {/* Detailed Couple Profiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {/* Groom Profile */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 dark:bg-[#200812]/90 rounded-3xl p-6 sm:p-8 border border-gold-champagne/40 shadow-royal relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={weddingConfig.couple.groom.image}
                alt={text(weddingConfig.couple.groom.name)}
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-gold-champagne shadow shrink-0"
              />
              <div className="text-center sm:text-left">
                <span className="text-xs uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-serif font-bold">
                  {text(weddingConfig.couple.groom.title)}
                </span>
                <h3 className="font-serif text-2xl font-bold text-royal-maroon dark:text-gold-light mt-0.5">
                  {text(weddingConfig.couple.groom.name)}
                </h3>
                <p className="text-xs text-royal-maroon-dark/60 dark:text-ivory/60 font-serif mt-1">
                  {weddingConfig.couple.groom.socialHandle}
                </p>
                <div className="mt-3 pt-3 border-t border-gold-champagne/20 text-xs text-royal-maroon-dark/70 dark:text-ivory/70 space-y-1">
                  <p><span className="font-semibold text-royal-maroon dark:text-gold-champagne">Mother:</span> Smt. Savitri Devi</p>
                  <p><span className="font-semibold text-royal-maroon dark:text-gold-champagne">Father:</span> Shri Rajesh Gupta</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed font-body mt-6 border-l-2 border-gold-champagne pl-4 italic">
              {text(weddingConfig.couple.groom.bio)}
            </p>
          </motion.div>

          {/* Bride Profile */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/80 dark:bg-[#200812]/90 rounded-3xl p-6 sm:p-8 border border-gold-champagne/40 shadow-royal relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={weddingConfig.couple.bride.image}
                alt={text(weddingConfig.couple.bride.name)}
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-gold-champagne shadow shrink-0"
              />
              <div className="text-center sm:text-left">
                <span className="text-xs uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-serif font-bold">
                  {text(weddingConfig.couple.bride.title)}
                </span>
                <h3 className="font-serif text-2xl font-bold text-royal-maroon dark:text-gold-light mt-0.5">
                  {text(weddingConfig.couple.bride.name)}
                </h3>
                <p className="text-xs text-royal-maroon-dark/60 dark:text-ivory/60 font-serif mt-1">
                  {weddingConfig.couple.bride.socialHandle}
                </p>
                <div className="mt-3 pt-3 border-t border-gold-champagne/20 text-xs text-royal-maroon-dark/70 dark:text-ivory/70 space-y-1">
                  <p><span className="font-semibold text-royal-maroon dark:text-gold-champagne">Mother:</span> Smt. Kaushalya Devi</p>
                  <p><span className="font-semibold text-royal-maroon dark:text-gold-champagne">Father:</span> Shri Muneeb Gupta</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed font-body mt-6 border-l-2 border-gold-champagne pl-4 italic">
              {text(weddingConfig.couple.bride.bio)}
            </p>
          </motion.div>
        </div>

        {/* Milestone Timeline Section */}
        <div className="relative">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold">
              {language === 'hi' ? 'यात्रा के मुख्य पड़ाव' : 'Chapter by Chapter'}
            </span>
            <h2 className="font-serif text-3xl font-bold text-royal-maroon dark:text-gold-light mt-1">
              {language === 'hi' ? 'प्रेम के मील के पत्थर' : 'The Milestones of Love'}
            </h2>
          </div>

          {/* Central Vertical Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-16 bottom-16 w-0.5 bg-gradient-to-b from-gold-champagne via-royal-maroon to-gold-champagne -translate-x-1/2" />

          {/* Timeline Cards */}
          <div className="space-y-12 sm:space-y-16">
            {weddingConfig.storyMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.7, delay: idx * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Photo Side */}
                  <div className="w-full md:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden border-2 border-gold-champagne/40 shadow-royal aspect-[16/10] group">
                      <img
                        src={milestone.image}
                        alt={text(milestone.title)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      {milestone.location && (
                        <div className="absolute bottom-3 left-3 text-ivory text-xs font-serif flex items-center gap-1 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">
                          <MapPin className="w-3.5 h-3.5 text-gold-champagne" />
                          <span>{milestone.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Center Node on Desktop */}
                  <div className="hidden md:flex w-10 h-10 rounded-full bg-gold-champagne text-royal-maroon-dark items-center justify-center font-bold font-serif text-xs shadow-gold shrink-0 z-10 border-2 border-ivory dark:border-[#150409]">
                    <Sparkles className="w-4 h-4" />
                  </div>

                  {/* Content Side */}
                  <div className="w-full md:w-1/2 bg-white/70 dark:bg-[#1e0711]/80 rounded-2xl p-6 border border-gold-champagne/30 shadow-sm text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light font-serif text-xs font-bold">
                        {milestone.year}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-royal-maroon dark:text-gold-light mb-2">
                      {text(milestone.title)}
                    </h3>
                    <p className="text-sm text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed font-body">
                      {text(milestone.description)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
