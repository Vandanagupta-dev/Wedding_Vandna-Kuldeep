import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { GaneshaMotif, MandalaDivider } from '../components/common/Motifs';
import { useLanguage } from '../context/LanguageContext';

export const NotFound: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-24 text-center">
      <div className="max-w-md mx-auto">
        <GaneshaMotif className="w-20 h-20 text-gold-champagne mx-auto mb-4" />
        <span className="font-serif text-6xl sm:text-7xl font-bold text-royal-maroon dark:text-gold-light">
          404
        </span>
        <h1 className="font-serif text-2xl font-bold text-royal-maroon dark:text-gold-light mt-2 mb-2">
          {language === 'hi' ? 'पृष्ठ उपलब्ध नहीं है' : 'Page Not Found'}
        </h1>
        <MandalaDivider className="my-4" />
        <p className="font-serif text-sm text-royal-maroon-dark/70 dark:text-ivory/70 mb-8">
          {language === 'hi'
            ? 'क्षमा करें, जिस पृष्ठ की आप तलाश कर रहे हैं वह उपलब्ध नहीं है। कृपया विवाह मुखपृष्ठ पर लौटें।'
            : 'The page you are looking for might have been moved or does not exist. Please return to the wedding celebration homepage.'}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gold-gradient text-royal-maroon-dark font-serif text-xs font-bold uppercase tracking-wider shadow-gold hover:scale-105 active:scale-95 transition-all"
        >
          <Home className="w-4 h-4" />
          <span>{language === 'hi' ? 'मुखपृष्ठ पर लौटें' : 'Return to Home'}</span>
        </Link>
      </div>
    </div>
  );
};
