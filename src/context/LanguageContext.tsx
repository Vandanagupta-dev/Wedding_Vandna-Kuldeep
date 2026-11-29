import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';

interface Translations {
  nav: {
    home: string;
    invitation: string;
    ourStory: string;
    events: string;
    gallery: string;
    rsvp: string;
    location: string;
    guestbook: string;
  };
  common: {
    weddingCelebration: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    viewInvitation: string;
    rsvpNow: string;
    addToCalendar: string;
    getDirections: string;
    copyLink: string;
    linkCopied: string;
    shareWhatsApp: string;
    downloadCard: string;
    downloadPdf: string;
    downloadImage: string;
    generating: string;
    playMusic: string;
    pauseMusic: string;
    musicConsent: string;
    enableAudio: string;
    dismiss: string;
    backToTop: string;
    weddingHashtag: string;
    contactUs: string;
    dressCode: string;
    blessings: string;
  };
  rsvp: {
    title: string;
    subtitle: string;
    notice: string;
    fullName: string;
    phone: string;
    email: string;
    attendees: string;
    eventsAttending: string;
    foodChoice: string;
    attendingYes: string;
    attendingNo: string;
    personalMessage: string;
    submitButton: string;
    submitting: string;
    thankYou: string;
    successMessage: string;
    viewResponses: string;
    noResponses: string;
    clearLocalData: string;
  };
  guestbook: {
    title: string;
    subtitle: string;
    yourName: string;
    yourRelation: string;
    yourCity: string;
    yourBlessing: string;
    postBlessing: string;
    posting: string;
    recentBlessings: string;
    localDemoNotice: string;
    deleteMyEntry: string;
  };
}

const UI_TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      invitation: 'Card',
      ourStory: 'Our Story',
      events: 'Events',
      gallery: 'Gallery',
      rsvp: 'RSVP',
      location: 'Venue',
      guestbook: 'Guestbook',
    },
    common: {
      weddingCelebration: 'The Wedding Celebration',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Mins',
      seconds: 'Secs',
      viewInvitation: 'View Royal Card',
      rsvpNow: 'RSVP Today',
      addToCalendar: 'Add to Calendar',
      getDirections: 'Get Directions',
      copyLink: 'Copy Invitation Link',
      linkCopied: 'Link Copied to Clipboard!',
      shareWhatsApp: 'Share on WhatsApp',
      downloadCard: 'Download Card',
      downloadPdf: 'Download PDF Card',
      downloadImage: 'Download PNG Card',
      generating: 'Preparing High-Res Card...',
      playMusic: 'Play Shehnai & Sitar',
      pauseMusic: 'Mute Music',
      musicConsent: 'Would you like to play auspicious royal wedding music?',
      enableAudio: 'Play Music',
      dismiss: 'Continue in Silence',
      backToTop: 'Back to Top',
      weddingHashtag: 'Official Celebration Hashtag',
      contactUs: 'For queries & assistance',
      dressCode: 'Attire Code',
      blessings: 'Blessings & Warm Wishes',
    },
    rsvp: {
      title: 'Kindly Grace Us With Your Presence',
      subtitle: 'Please confirm your attendance by Nov 30, 2026 to help us welcome you with royal warmth.',
      notice: 'Note: In this interactive frontend demo, your RSVP is stored in your local browser storage and is not transmitted to a live server.',
      fullName: 'Full Name',
      phone: 'Phone Number (with WhatsApp)',
      email: 'Email Address',
      attendees: 'Total Number of Attendees',
      eventsAttending: 'Select Ceremonies Attending',
      foodChoice: 'Catering & Dietary Preference',
      attendingYes: 'Joyfully Accept with Pleasure',
      attendingNo: 'Regretfully Decline with Warm Blessings',
      personalMessage: 'Special Note or Dietary Request for the Couple',
      submitButton: 'Confirm My Attendance',
      submitting: 'Saving Confirmation...',
      thankYou: 'Shubh Aagman! Thank You',
      successMessage: 'Your RSVP response has been confirmed and saved locally. We eagerly await your gracious arrival!',
      viewResponses: 'View Local Guest Responses (Demo)',
      noResponses: 'No local RSVP responses found yet.',
      clearLocalData: 'Reset Demo Responses',
    },
    guestbook: {
      title: 'Blessings & Guestbook',
      subtitle: 'Leave your heartfelt congratulations, memories, and auspicious prayers for Kuldeep & Vandana.',
      yourName: 'Your Name',
      yourRelation: 'Relation with Bride / Groom',
      yourCity: 'City / Country',
      yourBlessing: 'Your Warm Blessing or Message',
      postBlessing: 'Send Sacred Blessings',
      posting: 'Inscribing Blessings...',
      recentBlessings: 'Words of Love & Blessings',
      localDemoNotice: 'Messages written here are saved to your browser demo storage and showcased below.',
      deleteMyEntry: 'Remove this message',
    },
  },
  hi: {
    nav: {
      home: 'मुखपृष्ठ',
      invitation: 'निमंत्रण पत्र',
      ourStory: 'हमारी कहानी',
      events: 'शुभ कार्यक्रम',
      gallery: 'छायाचित्र',
      rsvp: 'उपस्थिति पुष्टि (RSVP)',
      location: 'स्थान एवं मार्ग',
      guestbook: 'शुभकामनाएं',
    },
    common: {
      weddingCelebration: 'शुभ विवाह महोत्सव',
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
      viewInvitation: 'शाही पत्रिका देखें',
      rsvpNow: 'उपस्थिति दर्ज करें',
      addToCalendar: 'कैलेंडर में जोड़ें',
      getDirections: 'मार्गदर्शन (दिशा)',
      copyLink: 'लिंक कॉपी करें',
      linkCopied: 'लिंक कॉपी हो गया!',
      shareWhatsApp: 'व्हाट्सएप पर साझा करें',
      downloadCard: 'कार्ड डाउनलोड करें',
      downloadPdf: 'पीडीएफ कार्ड डाउनलोड',
      downloadImage: 'फोटो कार्ड डाउनलोड',
      generating: 'कार्ड तैयार किया जा रहा है...',
      playMusic: 'शहनाई एवं सितार वादन',
      pauseMusic: 'संगीत बंद करें',
      musicConsent: 'क्या आप मांगलिक शहनाई एवं सितार संगीत सुनना चाहते हैं?',
      enableAudio: 'संगीत शुरू करें',
      dismiss: 'मौन रूप में जारी रखें',
      backToTop: 'ऊपर जाएं',
      weddingHashtag: 'विवाह हैशटैग',
      contactUs: 'सहायता एवं संपर्क सूत्र',
      dressCode: 'परिधान संहिता',
      blessings: 'स्नेहिल आशीष',
    },
    rsvp: {
      title: 'आपकी उपस्थिति ही हमारा सौभाग्य है',
      subtitle: 'कृपया ३० नवम्बर २०२६ तक अपनी गरिमामयी उपस्थिति की पुष्टि कर हमें कृतार्थ करें।',
      notice: 'नोट: इस फ्रंटएंड डेमो में आपकी प्रविष्टि आपके स्थानीय ब्राउज़र स्टोरेज में सुरक्षित की जाती है।',
      fullName: 'पूरा नाम',
      phone: 'मोबाइल नंबर',
      email: 'ईमेल पता',
      attendees: 'अतिथियों की कुल संख्या',
      eventsAttending: 'किन कार्यक्रमों में सम्मिलित होंगे',
      foodChoice: 'भोजन प्राथमिकता',
      attendingYes: 'सप्रेम एवं सहर्ष स्वीकार',
      attendingNo: 'असमर्थता के साथ स्नेहिल आशीष',
      personalMessage: 'वर-वधू के लिए कोई विशेष संदेश',
      submitButton: 'उपस्थिति पुष्टि दर्ज करें',
      submitting: 'सहेजा जा रहा है...',
      thankYou: 'हार्दिक आभार एवं शुभाशीर्वाद!',
      successMessage: 'आपकी उपस्थिति पुष्टि सहेजी गई है। हम आपके आगमन की सादर प्रतीक्षा कर रहे हैं!',
      viewResponses: 'स्थानीय प्रविष्टियां देखें (डेमो)',
      noResponses: 'अभी तक कोई स्थानीय प्रविष्टि नहीं मिली।',
      clearLocalData: 'डेमो डेटा रीसेट करें',
    },
    guestbook: {
      title: 'मंगल कामनाएं एवं आशीष',
      subtitle: 'कुलदीप और वंदना के नव जीवन के लिए अपने हृदयतल से आशीर्वाद और स्नेह संदेश लिखें।',
      yourName: 'आपका नाम',
      yourRelation: 'वर / वधू से संबंध',
      yourCity: 'शहर / देश',
      yourBlessing: 'आपका शुभ संदेश या आशीर्वाद',
      postBlessing: 'आशीर्वाद प्रेषित करें',
      posting: 'दर्ज किया जा रहा है...',
      recentBlessings: 'स्नेहीजनों के मंगल संदेश',
      localDemoNotice: 'यहाँ लिखे गए संदेश आपके ब्राउज़र के लोकल स्टोरेज में सुरक्षित होते हैं।',
      deleteMyEntry: 'संदेश हटाएं',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
  text: <T extends { en: string; hi: string }>(item: T | undefined | null) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'royal_wedding_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language;
      if (saved === 'en' || saved === 'hi') return saved;
    }
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const text = <T extends { en: string; hi: string }>(item: T | undefined | null): string => {
    if (!item) return '';
    return item[language] || item.en || '';
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: UI_TRANSLATIONS[language],
        text,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
