import React, { useState, useEffect } from 'react';
import { DailyContent, Language } from '../types';
import { BookOpen, Calendar as CalendarIcon, Loader2, Volume2, Share2 } from 'lucide-react';
import { fetchDailyContent } from '../services/geminiService';

interface ReadingsViewProps {
  date: Date;
  language: Language;
}

const ReadingsView: React.FC<ReadingsViewProps> = ({ date, language }) => {
  const [content, setContent] = useState<DailyContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadContent = async () => {
      setLoading(true);
      setError(null);
      
      const result = await fetchDailyContent(date, language);
      
      if (isMounted) {
        if ('error' in result) {
          setError(result.message);
        } else {
          setContent(result);
        }
        setLoading(false);
      }
    };

    loadContent();

    return () => { isMounted = false; };
  }, [date, language]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-church-600">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="text-lg">Preparing the Liturgy for you...</p>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="p-8 text-center text-red-600 bg-red-50 rounded-xl m-4">
        <p>{error || "Unable to load readings."}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-red-800 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Determine header color based on liturgical color
  const getHeaderColor = (colorStr: string) => {
    const c = (colorStr || '').toLowerCase();
    if (c.includes('purple')) return 'bg-liturgical-purple text-white';
    if (c.includes('red')) return 'bg-liturgical-red text-white';
    if (c.includes('green')) return 'bg-liturgical-green text-white';
    if (c.includes('gold') || c.includes('white')) return 'bg-yellow-500 text-white';
    return 'bg-church-600 text-white';
  };

  const headerClass = getHeaderColor(content.liturgicalColor);

  // Safely access readings object
  const readings = content.readings || {};

  return (
    <div className="max-w-3xl mx-auto pb-24 space-y-6">
      {/* Date Header */}
      <div className={`${headerClass} p-6 rounded-b-3xl shadow-lg text-center relative`}>
        <div className="absolute top-4 right-4 flex space-x-2">
            <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition">
                <Volume2 size={18} />
            </button>
            <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition">
                <Share2 size={18} />
            </button>
        </div>
        <h2 className="text-sm uppercase tracking-widest opacity-90 font-semibold mb-1">
          {content.liturgicalColor || 'Liturgy'} Liturgy
        </h2>
        <h1 className="text-2xl md:text-3xl font-serif font-bold mb-2">
          {content.date ? new Date(content.date).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : new Date(date).toLocaleDateString()}
        </h1>
      </div>

      <div className="px-4 space-y-6">
        {/* First Reading */}
        {readings.firstReading && (
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-church-100">
            <div className="flex items-center space-x-2 mb-4 text-church-700">
              <BookOpen size={20} />
              <h3 className="font-bold text-lg">First Reading</h3>
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-2 italic">{readings.firstReading.reference}</p>
            <div className="prose prose-church text-gray-800 leading-relaxed font-serif">
              {readings.firstReading.text}
            </div>
          </section>
        )}

        {/* Psalm */}
        {readings.psalm && (
          <section className="bg-church-50 p-6 rounded-2xl shadow-sm border border-church-100">
            <div className="text-center mb-4">
              <h3 className="font-bold text-lg text-church-800">Responsorial Psalm</h3>
              <p className="text-xs text-church-500">{readings.psalm.reference}</p>
            </div>
            <div className="text-center italic font-serif text-church-900 text-lg">
              "{readings.psalm.text}"
            </div>
          </section>
        )}

        {/* Second Reading (Conditional) */}
        {readings.secondReading && readings.secondReading.text && (
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-church-100">
            <div className="flex items-center space-x-2 mb-4 text-church-700">
              <BookOpen size={20} />
              <h3 className="font-bold text-lg">Second Reading</h3>
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-2 italic">{readings.secondReading.reference}</p>
            <div className="prose prose-church text-gray-800 leading-relaxed font-serif">
              {readings.secondReading.text}
            </div>
          </section>
        )}

        {/* Gospel */}
        {readings.gospel && (
          <section className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-liturgical-gold">
            <div className="flex items-center space-x-2 mb-4 text-church-800">
              <BookOpen size={24} className="text-liturgical-gold" />
              <h3 className="font-bold text-xl">The Gospel</h3>
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-4 italic">{readings.gospel.reference}</p>
            <div className="prose prose-lg text-gray-900 leading-relaxed font-serif">
              {readings.gospel.text}
            </div>
          </section>
        )}
        
        {/* Daily Reflection */}
        {content.dailyReflection && (
          <section className="bg-gradient-to-br from-church-100 to-white p-6 rounded-2xl shadow-md">
              <h3 className="text-lg font-bold text-church-800 mb-3 border-b border-church-200 pb-2">Daily Reflection</h3>
              <p className="text-gray-700 italic leading-relaxed">
                  {content.dailyReflection}
              </p>
          </section>
        )}
      </div>
    </div>
  );
};

export default ReadingsView;