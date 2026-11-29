import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import confetti from 'canvas-confetti';
import { Heart, Send, Sparkles, MessageCircle, Trash2, MapPin, CheckCircle, Info } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { GuestbookEntry } from '../types';
import { MandalaDivider, GaneshaMotif } from '../components/common/Motifs';
import { motion, AnimatePresence } from 'framer-motion';

const guestbookSchema = z.object({
  name: z.string().min(2, { message: 'Please enter your name' }),
  relation: z.string().min(2, { message: 'Please enter your relation (e.g. Friend, Cousin, Aunt)' }),
  city: z.string().optional(),
  message: z.string().min(5, { message: 'Blessing must be at least 5 characters' }),
});

type GuestbookFormValues = z.infer<typeof guestbookSchema>;

const LOCAL_STORAGE_KEY = 'royal_wedding_guestbook_messages';

export const Guestbook: React.FC = () => {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState<GuestbookEntry[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setMessages(JSON.parse(saved));
      } else {
        // Pre-populate with initial blessings
        setMessages(weddingConfig.initialBlessings);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(weddingConfig.initialBlessings));
      }
    } catch (e) {
      console.error('Error loading guestbook storage:', e);
      setMessages(weddingConfig.initialBlessings);
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GuestbookFormValues>({
    resolver: zodResolver(guestbookSchema),
    defaultValues: {
      name: '',
      relation: '',
      city: '',
      message: '',
    },
  });

  const onSubmit = (data: GuestbookFormValues) => {
    const newEntry: GuestbookEntry = {
      id: `blessing-${Date.now()}`,
      name: data.name,
      relation: data.relation,
      city: data.city || 'Well-wisher',
      message: data.message,
      timestamp: new Date().toISOString(),
    };

    const updated = [newEntry, ...messages];
    setMessages(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));

    // Celebration burst
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D4AF75', '#641C32', '#FFF9F0'],
      });
    } catch {
      // ignore
    }

    setIsSuccess(true);
    reset();
  };

  const removeEntry = (id: string) => {
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
      <div className="max-w-4xl mx-auto">
        {/* Header Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-gold-dark dark:text-gold-champagne font-serif text-xs uppercase tracking-widest font-semibold">
            {language === 'hi' ? 'आशीर्वाद एवं मंगल कामनाएं' : 'Blessings & Warm Wishes'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2">
            {t.guestbook.title}
          </h1>
          <MandalaDivider className="my-4" />
          <p className="font-serif text-sm sm:text-base text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed">
            {t.guestbook.subtitle}
          </p>

          <div className="mt-4 p-3 rounded-xl bg-gold-champagne/15 border border-gold-champagne/40 text-xs text-royal-maroon-dark/90 dark:text-ivory/90 flex items-center justify-center gap-2 max-w-xl mx-auto">
            <Info className="w-4 h-4 text-gold-dark dark:text-gold-champagne shrink-0" />
            <span>{t.guestbook.localDemoNotice}</span>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white/85 dark:bg-[#1f0710]/90 rounded-3xl p-6 sm:p-8 border border-gold-champagne/40 shadow-royal mb-16">
          <div className="flex items-center gap-2.5 mb-6 text-royal-maroon dark:text-gold-light font-serif">
            <Sparkles className="w-5 h-5 text-gold-champagne" />
            <h2 className="text-xl font-bold">{t.guestbook.postBlessing}</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-1.5">
                  {t.guestbook.yourName} *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Priya & Sandeep"
                  {...register('name')}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-ivory/50 dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory text-sm focus:outline-none focus:ring-2 focus:ring-gold-champagne transition-all ${
                    errors.name ? 'border-red-500' : 'border-gold-champagne/40'
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 font-serif">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-1.5">
                  {t.guestbook.yourRelation} *
                </label>
                <input
                  type="text"
                  placeholder="e.g. College Friend / Family"
                  {...register('relation')}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-ivory/50 dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory text-sm focus:outline-none focus:ring-2 focus:ring-gold-champagne transition-all ${
                    errors.relation ? 'border-red-500' : 'border-gold-champagne/40'
                  }`}
                />
                {errors.relation && (
                  <p className="text-red-500 text-xs mt-1 font-serif">{errors.relation.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-1.5">
                  {t.guestbook.yourCity}
                </label>
                <input
                  type="text"
                  placeholder="e.g. New Delhi"
                  {...register('city')}
                  className="w-full px-4 py-2.5 rounded-xl border border-gold-champagne/40 bg-ivory/50 dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory text-sm focus:outline-none focus:ring-2 focus:ring-gold-champagne transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-1.5">
                {t.guestbook.yourBlessing} *
              </label>
              <textarea
                rows={3}
                placeholder={language === 'hi' ? 'वर-वधू के सुखद एवं मंगलमय दांपत्य जीवन के लिए अपना आशीर्वाद यहाँ लिखें...' : 'Write your sincere congratulations, memories or auspicious prayers for Kuldeep & Vandana...'}
                {...register('message')}
                className={`w-full px-4 py-2.5 rounded-xl border bg-ivory/50 dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory text-sm focus:outline-none focus:ring-2 focus:ring-gold-champagne transition-all ${
                  errors.message ? 'border-red-500' : 'border-gold-champagne/40'
                }`}
              />
              {errors.message && (
                <p className="text-red-500 text-xs mt-1 font-serif">{errors.message.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <AnimatePresence>
                {isSuccess && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-serif flex items-center gap-1.5 font-bold"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>{language === 'hi' ? 'आशीर्वाद सफलतापूर्वक सहेजा गया!' : 'Blessing inscribed successfully!'}</span>
                  </motion.span>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSubmitting}
                className="ml-auto px-7 py-2.5 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold uppercase tracking-wider shadow-gold hover:shadow hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? t.guestbook.posting : t.guestbook.postBlessing}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Display Submitted Blessings */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gold-champagne/20 pb-3">
            <h2 className="font-serif text-xl font-bold text-royal-maroon dark:text-gold-light">
              {t.guestbook.recentBlessings} ({messages.length})
            </h2>
            <span className="text-xs text-gold-dark dark:text-gold-champagne font-serif font-semibold">
              #KuldeepWedsVandana
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {messages.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl bg-white/80 dark:bg-[#1e0711]/90 border border-gold-champagne/30 shadow-royal hover:shadow-xl transition-all relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-serif text-base font-bold text-royal-maroon dark:text-gold-light">
                        {entry.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gold-dark dark:text-gold-champagne font-serif">
                        <span>{entry.relation}</span>
                        {entry.city && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-0.5 text-royal-maroon-dark/60 dark:text-ivory/60">
                              <MapPin className="w-3 h-3 text-gold-champagne" />
                              {entry.city}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <Heart className="w-4 h-4 text-gold-champagne/80 fill-current shrink-0" />
                  </div>

                  <p className="text-sm text-royal-maroon-dark/85 dark:text-ivory/85 leading-relaxed font-body italic">
                    &ldquo;{entry.message}&rdquo;
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gold-champagne/15 flex items-center justify-between text-[11px] text-royal-maroon-dark/50 dark:text-ivory/50 font-serif">
                  <span>
                    {new Date(entry.timestamp).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  <button
                    onClick={() => removeEntry(entry.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-600 flex items-center gap-1 cursor-pointer"
                    title={t.guestbook.deleteMyEntry}
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
