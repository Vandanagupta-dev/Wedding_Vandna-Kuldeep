import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import confetti from 'canvas-confetti';
import { Heart, CheckCircle2, Trash2, Users, Utensils, Calendar, Phone, Mail, User, Info, Minus, Plus, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';
import { StoredRSVP } from '../types';
import { MandalaDivider } from '../components/common/Motifs';
import { motion, AnimatePresence } from 'framer-motion';

const rsvpSchema = z.object({
  guestName: z.string().min(2, { message: 'Please enter your name' }),
  phoneNumber: z.string().min(10, { message: 'Please enter a valid phone number' }),
  email: z.string().email().optional().or(z.literal('')),
  attendeesCount: z.number().min(1, { message: 'Must be at least 1 guest' }).max(15, { message: 'Maximum 15 guests' }),
  selectedEvents: z.array(z.string()).min(1, { message: 'Please select at least one event' }),
  foodPreference: z.enum(['vegetarian', 'jain', 'non-vegetarian', 'all']).optional(),
  attendanceStatus: z.enum(['attending', 'regret']),
  message: z.string().optional(),
});

type RSVPFormValues = z.infer<typeof rsvpSchema>;

const LOCAL_STORAGE_KEY = 'royal_wedding_rsvp_submissions';

export const RSVP: React.FC = () => {
  const { language, text } = useLanguage();
  const [submissions, setSubmissions] = useState<StoredRSVP[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showDemoList, setShowDemoList] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setSubmissions(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading RSVP storage:', e);
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RSVPFormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      guestName: '',
      phoneNumber: '',
      email: '',
      attendeesCount: 1,
      selectedEvents: ['tilak', 'haldi', 'mehandi', 'sangeet', 'wedding'],
      foodPreference: 'vegetarian',
      attendanceStatus: 'attending',
      message: '',
    },
  });

  const attendeesCount = watch('attendeesCount') || 1;
  const attendanceStatus = watch('attendanceStatus');

  const incrementGuests = () => {
    if (attendeesCount < 15) {
      setValue('attendeesCount', attendeesCount + 1);
    }
  };

  const decrementGuests = () => {
    if (attendeesCount > 1) {
      setValue('attendeesCount', attendeesCount - 1);
    }
  };

  const onSubmit = (data: RSVPFormValues) => {
    const newSubmission: StoredRSVP = {
      ...data,
      foodPreference: data.foodPreference || 'vegetarian',
      email: data.email || `${data.phoneNumber}@guest.local`,
      id: `rsvp-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };

    const updated = [newSubmission, ...submissions];
    setSubmissions(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));

    // Celebratory Confetti Burst
    try {
      confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#D4AF75', '#641C32', '#FFF9F0', '#EBD4D1'],
      });
    } catch {
      // ignore
    }

    setIsSuccess(true);
    reset({
      guestName: '',
      phoneNumber: '',
      email: '',
      attendeesCount: 1,
      selectedEvents: ['tilak', 'haldi', 'mehandi', 'sangeet', 'wedding'],
      foodPreference: 'vegetarian',
      attendanceStatus: 'attending',
      message: '',
    });
  };

  const removeSubmission = (id: string) => {
    const updated = submissions.filter((s) => s.id !== id);
    setSubmissions(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  };

  const clearAllSubmissions = () => {
    if (window.confirm(language === 'hi' ? 'क्या आप सभी सहेजे गए स्थानीय आरएसवीपी रिकॉर्ड हटाना चाहते हैं?' : 'Reset all locally stored demo RSVP responses?')) {
      setSubmissions([]);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-ivory dark:bg-[#150409]">
      <div className="max-w-3xl mx-auto">
        {/* Header Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold-champagne/20 text-gold-dark dark:text-gold-light font-serif text-xs font-bold uppercase tracking-[0.2em] mb-2">
            {language === 'hi' ? 'कृपया २५ फरवरी २०२७ तक उत्तर दें' : 'KINDLY REPLY BY 25TH FEBRUARY 2027'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-royal-maroon dark:text-gold-light font-bold mt-2">
            {language === 'hi' ? 'क्या आप हमारे साथ शामिल होंगे?' : 'Will You Join Us?'}
          </h1>
          <MandalaDivider className="my-4" />
          <p className="font-serif text-sm sm:text-base text-royal-maroon-dark/80 dark:text-ivory/80 leading-relaxed">
            {language === 'hi'
              ? 'आपकी उपस्थिति ही हमारा सौभाग्य है। कुलदीप एवं वंदना के विवाह महोत्सव के लिए अपनी उपस्थिति दर्ज करें।'
              : 'Together with their families, Kuldeep & Vandana joyfully invite you to celebrate the beginning of their forever.'}
          </p>

          {/* Frontend Demo Banner */}
          <div className="mt-4 p-3 rounded-xl bg-gold-champagne/15 border border-gold-champagne/40 text-xs text-royal-maroon-dark/90 dark:text-ivory/90 flex items-center justify-center gap-2 max-w-xl mx-auto">
            <Info className="w-4 h-4 text-gold-dark dark:text-gold-champagne shrink-0" />
            <span>
              {language === 'hi'
                ? 'नोट: इस फ्रंटएंड डेमो में आपकी प्रविष्टि आपके स्थानीय ब्राउज़र स्टोरेज में सुरक्षित होती है।'
                : 'Note: Responses in this interactive frontend demo are stored in your local browser storage.'}
            </span>
          </div>
        </div>

        {/* Success Alert Banner */}
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 p-6 rounded-2xl bg-emerald-deep text-ivory border border-gold-champagne/60 shadow-royal text-center"
            >
              <CheckCircle2 className="w-10 h-10 text-gold-champagne mx-auto mb-2" />
              <h3 className="font-serif text-xl font-bold text-gold-light">
                {language === 'hi' ? 'हार्दिक धन्यवाद!' : 'Thank You!'}
              </h3>
              <p className="text-sm text-ivory/90 mt-1 max-w-md mx-auto">
                {language === 'hi'
                  ? 'आपकी उपस्थिति पुष्टि सहेज ली गई है। हम आपके आगमन की सादर प्रतीक्षा कर रहे हैं!'
                  : 'Your RSVP has been confirmed and saved. We eagerly await your arrival in Kushinagar!'}
              </p>
              <button
                onClick={() => setIsSuccess(false)}
                className="mt-4 px-5 py-1.5 rounded-full bg-gold-champagne text-royal-maroon-dark text-xs font-serif font-bold uppercase tracking-wider"
              >
                {language === 'hi' ? 'ठीक है' : 'Dismiss'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main RSVP Form Card */}
        <div className="bg-white/90 dark:bg-[#1f0710]/95 rounded-3xl p-6 sm:p-10 border border-gold-champagne/40 shadow-royal">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Joyfully Accept / Regretfully Decline Switch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  attendanceStatus === 'attending'
                    ? 'border-royal-maroon dark:border-gold-champagne bg-royal-maroon/10 dark:bg-royal-maroon/30 shadow-sm font-bold text-royal-maroon dark:text-gold-light'
                    : 'border-gold-champagne/30 hover:border-gold-champagne/60 text-royal-maroon-dark/70 dark:text-ivory/70'
                }`}
              >
                <input
                  type="radio"
                  value="attending"
                  {...register('attendanceStatus')}
                  className="accent-royal-maroon w-4 h-4 hidden"
                />
                <span className="text-base sm:text-lg font-serif">Joyfully Accept 🎉</span>
              </label>

              <label
                className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  attendanceStatus === 'regret'
                    ? 'border-royal-maroon dark:border-gold-champagne bg-royal-maroon/10 dark:bg-royal-maroon/30 shadow-sm font-bold text-royal-maroon dark:text-gold-light'
                    : 'border-gold-champagne/30 hover:border-gold-champagne/60 text-royal-maroon-dark/70 dark:text-ivory/70'
                }`}
              >
                <input
                  type="radio"
                  value="regret"
                  {...register('attendanceStatus')}
                  className="accent-royal-maroon w-4 h-4 hidden"
                />
                <span className="text-base sm:text-lg font-serif">Regretfully Decline 💌</span>
              </label>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-1.5">
                  Your Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Kumar"
                    {...register('guestName')}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-ivory/50 dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory text-sm focus:outline-none focus:ring-2 focus:ring-gold-champagne transition-all ${
                      errors.guestName ? 'border-red-500' : 'border-gold-champagne/40'
                    }`}
                  />
                  <User className="w-4 h-4 text-gold-champagne absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.guestName && (
                  <p className="text-red-500 text-xs mt-1 font-serif">{errors.guestName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-1.5">
                  Phone *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    {...register('phoneNumber')}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-ivory/50 dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory text-sm focus:outline-none focus:ring-2 focus:ring-gold-champagne transition-all ${
                      errors.phoneNumber ? 'border-red-500' : 'border-gold-champagne/40'
                    }`}
                  />
                  <Phone className="w-4 h-4 text-gold-champagne absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.phoneNumber && (
                  <p className="text-red-500 text-xs mt-1 font-serif">{errors.phoneNumber.message}</p>
                )}
              </div>
            </div>

            {/* Guests with - 1 + Stepper */}
            <div className="p-4 rounded-2xl bg-ivory/60 dark:bg-[#18040a] border border-gold-champagne/30 flex items-center justify-between">
              <div>
                <span className="font-serif text-sm font-bold text-royal-maroon dark:text-gold-light block">
                  Guests
                </span>
                <span className="text-xs text-royal-maroon-dark/60 dark:text-ivory/60">
                  Total people attending with you
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={decrementGuests}
                  className="w-9 h-9 rounded-full bg-gold-champagne/20 hover:bg-gold-champagne/40 text-royal-maroon dark:text-gold-light font-bold flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Decrease guests"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-serif text-lg font-bold w-6 text-center text-royal-maroon dark:text-gold-light">
                  {attendeesCount}
                </span>
                <button
                  type="button"
                  onClick={incrementGuests}
                  className="w-9 h-9 rounded-full bg-gold-champagne/20 hover:bg-gold-champagne/40 text-royal-maroon dark:text-gold-light font-bold flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Increase guests"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Which events will you attend? */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-2">
                Which events will you attend? *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {weddingConfig.events.map((ev) => (
                  <label
                    key={ev.id}
                    className="flex items-center gap-2.5 p-3 rounded-xl border border-gold-champagne/40 bg-ivory/40 dark:bg-[#18050b] cursor-pointer hover:bg-gold-champagne/15 transition-colors"
                  >
                    <input
                      type="checkbox"
                      value={ev.id}
                      {...register('selectedEvents')}
                      className="accent-royal-maroon w-4 h-4 rounded"
                    />
                    <span className="font-serif text-xs font-semibold text-royal-maroon-dark dark:text-ivory">
                      {ev.emoji} {text(ev.name)}
                    </span>
                  </label>
                ))}
              </div>
              {errors.selectedEvents && (
                <p className="text-red-500 text-xs mt-1 font-serif">{errors.selectedEvents.message}</p>
              )}
            </div>

            {/* Wishes for the couple */}
            <div>
              <label className="block text-xs font-serif uppercase tracking-widest text-gold-dark dark:text-gold-champagne font-bold mb-1.5">
                Wishes for the couple
              </label>
              <textarea
                rows={3}
                placeholder="Warm blessings or special notes for Kuldeep & Vandana..."
                {...register('message')}
                className="w-full px-4 py-2.5 rounded-xl border border-gold-champagne/40 bg-ivory/50 dark:bg-[#150409] text-royal-maroon-dark dark:text-ivory text-sm focus:outline-none focus:ring-2 focus:ring-gold-champagne transition-all"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-3 text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-12 py-3.5 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs sm:text-sm uppercase tracking-widest font-bold shadow-gold hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Saving...' : 'Send RSVP'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Demo Submissions Inspector */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowDemoList(!showDemoList)}
              className="text-xs font-serif uppercase tracking-widest font-bold text-royal-maroon dark:text-gold-light hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <Users className="w-4 h-4 text-gold-champagne" />
              <span>Demo RSVP List ({submissions.length})</span>
            </button>

            {submissions.length > 0 && (
              <button
                onClick={clearAllSubmissions}
                className="text-xs font-serif text-red-500 hover:text-red-700 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset Demo Responses</span>
              </button>
            )}
          </div>

          {showDemoList && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-3"
            >
              {submissions.length === 0 ? (
                <div className="p-6 rounded-2xl bg-white/50 dark:bg-[#1f0710]/50 border border-gold-champagne/20 text-center text-xs text-royal-maroon-dark/60 dark:text-ivory/60 font-serif">
                  No local RSVP responses found yet.
                </div>
              ) : (
                submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-4 rounded-xl bg-white dark:bg-[#200812] border border-gold-champagne/30 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-sm text-royal-maroon dark:text-gold-light">
                          {sub.guestName}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            sub.attendanceStatus === 'attending'
                              ? 'bg-emerald-subtle text-emerald-deep dark:bg-emerald-900/40 dark:text-emerald-300'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {sub.attendanceStatus === 'attending' ? 'Joyfully Accept 🎉' : 'Regretfully Decline 💌'}
                        </span>
                      </div>
                      <p className="text-royal-maroon-dark/70 dark:text-ivory/70 mt-1">
                        {sub.attendeesCount} {sub.attendeesCount === 1 ? 'Guest' : 'Guests'} • {sub.phoneNumber}
                      </p>
                      {sub.message && (
                        <p className="italic text-royal-maroon-dark/90 dark:text-ivory/90 mt-1 font-serif">
                          &ldquo;{sub.message}&rdquo;
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => removeSubmission(sub.id)}
                      className="text-red-400 hover:text-red-600 p-1.5 self-end sm:self-center cursor-pointer"
                      title="Delete local entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
