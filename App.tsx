import React, { useState, useEffect } from 'react';
import { ViewState, Language } from './types';
import LanguageSelector from './components/LanguageSelector';
import ReadingsView from './components/ReadingsView';
import SaintsView from './components/SaintsView';
import HymnsView from './components/HymnsView';
import ContactView from './components/ContactView';
import { BookOpen, User, Music, Phone, Calendar as CalendarIcon, Loader2 } from 'lucide-react';

// Date boundaries
const MIN_DATE = '2025-11-30';
const MAX_DATE = '2027-11-28';

// Diocese Logo URL
const LOGO_URL = "https://i.imgur.com/u2k0r0y.jpeg";

const SplashScreen: React.FC = () => (
    <div className="fixed inset-0 bg-church-900 flex flex-col items-center justify-center z-[100] animate-fade-in">
        <div className="relative mb-8">
             {/* Glow effect */}
            <div className="absolute inset-0 bg-gold-400/30 blur-2xl rounded-full animate-pulse"></div>
            
            {/* Logo Container */}
            <div className="bg-white p-1 rounded-full shadow-2xl relative z-10 w-40 h-40 flex items-center justify-center overflow-hidden border-4 border-gold-500">
                <img 
                    src={LOGO_URL} 
                    alt="Diocese Logo" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://via.placeholder.com/150/5d463e/ffffff?text=Diocese";
                    }}
                />
            </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2 tracking-wide text-center">Simla-Chandigarh</h1>
        <p className="text-church-300 uppercase tracking-[0.2em] text-sm animate-pulse">Diocese Companion</p>
    </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('readings');
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [language, setLanguage] = useState<Language>(Language.English);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Simulate splash screen delay
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(e.target.value);
    if (!isNaN(newDate.getTime())) {
      setCurrentDate(newDate);
    }
  };

  const navItems: { id: ViewState; label: string; icon: React.ReactNode }[] = [
    { id: 'readings', label: 'Readings', icon: <BookOpen size={24} /> },
    { id: 'saints', label: 'Saints', icon: <User size={24} /> },
    { id: 'hymns', label: 'Hymns', icon: <Music size={24} /> },
    { id: 'contact', label: 'Contact', icon: <Phone size={24} /> },
  ];

  if (showSplash) {
      return <SplashScreen />;
  }

  return (
    <div className="min-h-screen bg-church-50 flex flex-col font-sans transition-colors duration-500">
      {/* Top Header */}
      <header className="bg-church-900 text-white sticky top-0 z-50 shadow-xl border-b border-church-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
                {/* Header Logo - Left Side */}
                <div className="h-11 w-11 md:h-12 md:w-12 rounded-full bg-white border-2 border-gold-500 overflow-hidden shadow-md flex-shrink-0">
                    <img 
                        src={LOGO_URL} 
                        alt="Logo" 
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                </div>
                <div>
                    <h1 className="font-display font-bold text-lg leading-tight tracking-wide text-white">Simla-Chandigarh</h1>
                    <p className="text-[10px] text-church-200 tracking-widest uppercase font-semibold">Diocese App</p>
                </div>
            </div>

            <div className="flex items-center space-x-4">
                <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
            </div>
        </div>
      </header>

      {/* Sub-Header: Date Picker */}
      {(currentView === 'readings' || currentView === 'saints') && (
        <div className="bg-church-800 text-white py-3 px-4 shadow-inner relative z-40">
            <div className="max-w-5xl mx-auto flex items-center justify-between sm:justify-end">
                <span className="text-xs text-church-300 uppercase tracking-wider font-semibold sm:hidden">
                    {currentView === 'readings' ? 'Daily Liturgy' : 'Saint of the Day'}
                </span>
                <div className="flex items-center space-x-2 bg-church-900/50 px-3 py-1.5 rounded-lg border border-church-700">
                    <CalendarIcon size={14} className="text-gold-400" />
                    <input 
                        type="date" 
                        value={currentDate.toISOString().split('T')[0]}
                        min={MIN_DATE}
                        max={MAX_DATE}
                        onChange={handleDateChange}
                        className="bg-transparent text-white text-sm border-none focus:ring-0 outline-none p-0 w-32 font-medium"
                    />
                </div>
            </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
        <div className="animate-fade-in">
            {currentView === 'readings' && <ReadingsView date={currentDate} language={language} />}
            {currentView === 'saints' && <SaintsView date={currentDate} language={language} />}
            {currentView === 'hymns' && <HymnsView language={language} />}
            {currentView === 'contact' && <ContactView />}
        </div>
      </main>

      {/* Bottom Navigation Tabs - Optimized for Mobile Touch */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 pb-safe shadow-[0_-5px_15px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-5xl mx-auto flex justify-around items-end">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
                <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex-1 flex flex-col items-center py-3 space-y-1 transition-all duration-300 relative group overflow-hidden ${
                    isActive ? 'text-church-700' : 'text-gray-400 hover:text-church-500'
                }`}
                >
                {/* Active Indicator Line */}
                <div className={`absolute top-0 w-12 h-0.5 bg-church-600 rounded-b-full transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>
                
                <div className={`transform transition-transform duration-300 ${isActive ? 'scale-110 -translate-y-0.5' : 'group-hover:scale-105'}`}>
                    {item.icon}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                    {item.label}
                </span>
                </button>
            );
          })}
        </div>
      </nav>
      {/* Safe Area padding for mobile nav */}
      <div className="h-20 md:h-0"></div>
    </div>
  );
};

export default App;