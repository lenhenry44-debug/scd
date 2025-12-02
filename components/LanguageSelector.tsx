import React from 'react';
import { Language } from '../types';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLanguage, onLanguageChange }) => {
  return (
    <div className="relative group">
      <button className="flex items-center space-x-1 text-white hover:text-gray-200 transition-colors">
        <Globe size={20} />
        <span className="hidden sm:inline font-medium">{currentLanguage}</span>
      </button>
      
      <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl overflow-hidden z-50 hidden group-hover:block border border-gray-100">
        {(Object.values(Language) as Language[]).map((lang) => (
          <button
            key={lang}
            onClick={() => onLanguageChange(lang)}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-church-50 ${
              currentLanguage === lang ? 'bg-church-100 text-church-900 font-semibold' : 'text-gray-700'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;