import React, { useState, useEffect } from 'react';
import { DailyContent, Language } from '../types';
import { fetchDailyContent } from '../services/geminiService';
import { Loader2, Sparkles, Quote } from 'lucide-react';

interface SaintsViewProps {
  date: Date;
  language: Language;
}

const SaintsView: React.FC<SaintsViewProps> = ({ date, language }) => {
  const [content, setContent] = useState<DailyContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      setLoading(true);
      const result = await fetchDailyContent(date, language);
      if (isMounted) {
        if (!('error' in result)) {
          setContent(result);
        }
        setLoading(false);
      }
    };
    load();
    return () => { isMounted = false; };
  }, [date, language]);

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-church-500" /></div>;
  if (!content) return <div className="text-center py-10">Data unavailable.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 pb-24 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-church-600 font-semibold uppercase text-sm tracking-wider">Saint of the Day</h2>
        <h1 className="text-4xl font-serif font-bold text-gray-900">{content.saint.name}</h1>
        <div className="h-1 w-24 bg-church-400 mx-auto rounded-full mt-4"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Placeholder Image for Saint - using picsum with seed for consistency on re-renders for same day */}
        <div className="h-64 bg-gray-200 relative">
            <img 
                src={`https://picsum.photos/seed/${content.saint.name.replace(/\s/g, '')}/800/600`} 
                alt={content.saint.name}
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <p className="text-white p-6 font-medium italic opacity-90 w-full text-center">
                    "Pray for us."
                </p>
            </div>
        </div>

        <div className="p-8 space-y-6">
            <div className="flex items-start space-x-3">
                <Sparkles className="text-yellow-500 mt-1 flex-shrink-0" />
                <div>
                    <h3 className="font-bold text-xl text-gray-800 mb-2">Biography</h3>
                    <p className="text-gray-600 leading-relaxed font-serif">
                        {content.saint.bio}
                    </p>
                </div>
            </div>

            <div className="bg-church-50 p-6 rounded-xl border border-church-100 relative">
                <Quote className="absolute top-4 left-4 text-church-200 w-8 h-8 rotate-180" />
                <div className="relative z-10 pl-6">
                    <h3 className="font-bold text-lg text-church-800 mb-2">Spiritual Lesson</h3>
                    <p className="text-church-700 italic font-medium">
                        {content.saint.reflection}
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SaintsView;