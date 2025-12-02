import React, { useState } from 'react';
import { Hymn, Language } from '../types';
import { fetchHymnLyrics } from '../services/geminiService';
import { Music, Search, ChevronRight, ArrowLeft, Loader2, Book, Mic2 } from 'lucide-react';

type HymnCategory = 'Joyful Lips' | 'Hindi' | 'Punjabi';

// Extended database
const HYMN_DATABASE: Record<HymnCategory, Hymn[]> = {
  'Joyful Lips': [
    { id: 'jl-1', title: 'Abide With Me', category: 'General' },
    { id: 'jl-2', title: 'All to Jesus I Surrender', category: 'Offertory' },
    { id: 'jl-3', title: 'All Things Bright and Beautiful', category: 'Creation' },
    { id: 'jl-4', title: 'Amazing Grace', category: 'General' },
    { id: 'jl-5', title: 'As the Deer Panteth', category: 'Communion' },
    { id: 'jl-6', title: 'Ave Maria', category: 'Marian' },
    { id: 'jl-7', title: 'Bind Us Together', category: 'Gathering' },
    { id: 'jl-8', title: 'Blest Are They', category: 'Beatitudes' },
    { id: 'jl-9', title: 'Come Holy Ghost', category: 'Holy Spirit' },
    { id: 'jl-10', title: 'Enter His Gates', category: 'Entrance' },
    { id: 'jl-11', title: 'Father I Adore You', category: 'Worship' },
    { id: 'jl-12', title: 'Give Thanks', category: 'Thanksgiving' },
    { id: 'jl-13', title: 'Glory and Praise to Our God', category: 'Praise' },
    { id: 'jl-14', title: 'Go the Mass is Ended', category: 'Recessional' },
    { id: 'jl-15', title: 'Great is Thy Faithfulness', category: 'Worship' },
    { id: 'jl-16', title: 'Here I Am, Lord', category: 'Vocation' },
    { id: 'jl-17', title: 'Holy, Holy, Holy', category: 'Sanctus' },
    { id: 'jl-18', title: 'How Great Thou Art', category: 'Worship' },
    { id: 'jl-19', title: 'I Am the Bread of Life', category: 'Communion' },
    { id: 'jl-20', title: 'I Have Decided to Follow Jesus', category: 'Mission' },
    { id: 'jl-21', title: 'Joy to the World', category: 'Christmas' },
    { id: 'jl-22', title: 'Just As I Am', category: 'Penitential' },
    { id: 'jl-23', title: 'Like A Sunflower', category: 'Offertory' },
    { id: 'jl-24', title: 'Lord of the Dance', category: 'General' },
    { id: 'jl-25', title: 'Make Me A Channel of Your Peace', category: 'Peace' },
    { id: 'jl-26', title: 'Morning Has Broken', category: 'Morning' },
    { id: 'jl-27', title: 'Nearer My God to Thee', category: 'General' },
    { id: 'jl-28', title: 'O Come All Ye Faithful', category: 'Christmas' },
    { id: 'jl-29', title: 'On Eagles Wings', category: 'Comfort' },
    { id: 'jl-30', title: 'One Bread, One Body', category: 'Communion' },
    { id: 'jl-31', title: 'Seek Ye First', category: 'Gospel' },
    { id: 'jl-32', title: 'Silent Night', category: 'Christmas' },
    { id: 'jl-33', title: 'Sing A New Song', category: 'Praise' },
    { id: 'jl-34', title: 'Spirit of God', category: 'Holy Spirit' },
    { id: 'jl-35', title: 'Stand Together', category: 'Unity' },
    { id: 'jl-36', title: 'Take and Receive', category: 'Offertory' },
    { id: 'jl-37', title: 'This is the Day', category: 'Gathering' },
    { id: 'jl-38', title: 'To God Be The Glory', category: 'Praise' },
    { id: 'jl-39', title: 'Walk With Me Oh My Lord', category: 'General' },
    { id: 'jl-40', title: 'What A Friend We Have in Jesus', category: 'Friendship' },
  ],
  'Hindi': [
    { id: 'hi-1', title: 'Aao Chale Hum', category: 'Entrance' },
    { id: 'hi-2', title: 'Aaradhana', category: 'Worship' },
    { id: 'hi-3', title: 'Choti Si Zindagi', category: 'Reflection' },
    { id: 'hi-4', title: 'Dil Se Aradhana', category: 'Praise' },
    { id: 'hi-5', title: 'Ek Roti Ek Tan', category: 'Communion' },
    { id: 'hi-6', title: 'Hey Pita Hamare', category: 'Prayer' },
    { id: 'hi-7', title: 'Hum Ko Man Ki Shakti Dena', category: 'Prayer' },
    { id: 'hi-8', title: 'Jeevan Jal', category: 'Communion' },
    { id: 'hi-9', title: 'Khushkhabri', category: 'Gospel' },
    { id: 'hi-10', title: 'Maa Tujhe Pranam', category: 'Marian' },
    { id: 'hi-11', title: 'Mahima Ho Tera', category: 'Gloria' },
    { id: 'hi-12', title: 'Pawan Atma Aao', category: 'Holy Spirit' },
    { id: 'hi-13', title: 'Prabhu Ka Pyar', category: 'Love' },
    { id: 'hi-14', title: 'Pyaasa Hiran', category: 'Psalm' },
    { id: 'hi-15', title: 'Senaon Ke Prabhu', category: 'Sanctus' },
    { id: 'hi-16', title: 'Tera Lahu', category: 'Lent' },
    { id: 'hi-17', title: 'Tere Paas Aata Hoon', category: 'Offertory' },
    { id: 'hi-18', title: 'Tu Hi Rab Hai', category: 'Worship' },
    { id: 'hi-19', title: 'Vachan Tumhara', category: 'Word' },
    { id: 'hi-20', title: 'Yeshu Bulata Tumhe', category: 'Invitation' },
  ],
  'Punjabi': [
    { id: 'pu-1', title: 'Aaja Aaja Yeshu Mere', category: 'Worship' },
    { id: 'pu-2', title: 'Asin Udde Jaavange', category: 'Hope' },
    { id: 'pu-3', title: 'Balle Balle Yeshu Ji', category: 'Praise' },
    { id: 'pu-4', title: 'Dhanwaad Hove Tera', category: 'Thanksgiving' },
    { id: 'pu-5', title: 'Dil Da Buha Khol De', category: 'Entrance' },
    { id: 'pu-6', title: 'Halleluja Gao', category: 'Praise' },
    { id: 'pu-7', title: 'Hoya Paida', category: 'Christmas' },
    { id: 'pu-8', title: 'Khuda Da Pyar', category: 'Love' },
    { id: 'pu-9', title: 'Mainu Chhu Gaya', category: 'Healing' },
    { id: 'pu-10', title: 'Mera Masih Aayega', category: 'Advent' },
    { id: 'pu-11', title: 'Mere Masiha', category: 'Prayer' },
    { id: 'pu-12', title: 'Nachaange Gayange', category: 'Celebration' },
    { id: 'pu-13', title: 'Paak Rooh Aja', category: 'Holy Spirit' },
    { id: 'pu-14', title: 'Prabhu Yeshu Aaya', category: 'General' },
    { id: 'pu-15', title: 'Rabba Rabba Meinh', category: 'Prayer' },
    { id: 'pu-16', title: 'Rooh Di Hawa', category: 'Worship' },
    { id: 'pu-17', title: 'Sade Wangu', category: 'Passion' },
    { id: 'pu-18', title: 'Tera Lahu', category: 'Communion' },
    { id: 'pu-19', title: 'Tu Hi Tu', category: 'Adoration' },
    { id: 'pu-20', title: 'Yeshu Mere Naal Naal', category: 'Guidance' },
  ]
};

interface HymnsViewProps {
  language: Language;
}

const HymnsView: React.FC<HymnsViewProps> = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState<HymnCategory>('Joyful Lips');
  const [selectedHymn, setSelectedHymn] = useState<Hymn | null>(null);
  const [lyrics, setLyrics] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSelectHymn = async (hymn: Hymn) => {
    setSelectedHymn(hymn);
    setLoading(true);
    setLyrics('');
    
    // Determine language context for AI
    const lang = activeCategory === 'Joyful Lips' ? Language.English : 
                 activeCategory === 'Hindi' ? Language.Hindi : Language.Punjabi;
                 
    const fetchedLyrics = await fetchHymnLyrics(hymn.title, lang);
    setLyrics(fetchedLyrics);
    setLoading(false);
  };

  const handleBack = () => {
    setSelectedHymn(null);
    setLyrics('');
  };

  const filteredHymns = HYMN_DATABASE[activeCategory].filter(h => 
    h.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // If a hymn is selected, show lyrics view
  if (selectedHymn) {
    return (
      <div className="max-w-4xl mx-auto p-4 pb-28 animate-slide-up">
        <button 
          onClick={handleBack}
          className="group flex items-center text-church-600 mb-6 font-medium transition-colors hover:text-church-800"
        >
          <div className="bg-white p-2 rounded-full shadow-sm mr-2 group-hover:shadow-md transition-shadow">
            <ArrowLeft size={20} />
          </div>
          Back to Hymnal
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-church-100">
            {/* Header */}
            <div className="bg-gradient-to-r from-church-700 to-church-600 p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10">
                    <Music size={200} />
                </div>
                <h2 className="text-3xl font-display font-bold relative z-10 mb-2">{selectedHymn.title}</h2>
                <div className="flex items-center space-x-2 text-church-100 relative z-10">
                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                        {selectedHymn.category}
                    </span>
                    <span className="text-sm">• {activeCategory}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-8 min-h-[50vh] bg-church-50/50">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 text-church-500">
                    <Loader2 className="animate-spin mb-4 text-church-600" size={40} />
                    <p className="font-serif italic">Retrieving lyrics from the archive...</p>
                    </div>
                ) : (
                    <div className="prose prose-lg prose-church max-w-none font-serif text-gray-800 whitespace-pre-line leading-loose text-center">
                    {lyrics}
                    </div>
                )}
            </div>
            
            {/* Footer */}
            <div className="bg-church-50 px-8 py-4 border-t border-church-100 flex justify-between items-center text-xs text-gray-400 uppercase tracking-widest">
                <span>Simla-Chandigarh Diocese</span>
                <span>CCLI / Public Domain</span>
            </div>
        </div>
      </div>
    );
  }

  // Dashboard view
  return (
    <div className="max-w-4xl mx-auto p-4 pb-28 space-y-6">
      <div className="text-center py-8">
        <h1 className="text-4xl font-display font-bold text-church-900 mb-2">Diocesan Hymnal</h1>
        <p className="text-church-600 font-serif italic">"Sing to the Lord a new song"</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center space-x-2 bg-white p-1.5 rounded-2xl shadow-sm border border-church-100 mx-auto max-w-lg mb-6">
        {(Object.keys(HYMN_DATABASE) as HymnCategory[]).map((cat) => (
            <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setSearchTerm(''); }}
                className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat 
                    ? 'bg-church-700 text-white shadow-md' 
                    : 'text-gray-500 hover:bg-church-50 hover:text-church-700'
                }`}
            >
                {cat}
            </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-lg mx-auto mb-8 group">
        <div className="absolute inset-0 bg-church-200 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
        <div className="relative bg-white rounded-xl shadow-sm flex items-center overflow-hidden border border-church-100 focus-within:ring-2 focus-within:ring-church-300 focus-within:border-transparent transition">
            <Search className="ml-4 text-gray-400" size={20} />
            <input
            type="text"
            placeholder={`Search ${activeCategory} songs...`}
            className="w-full px-4 py-3.5 outline-none text-gray-700 placeholder-gray-400 bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-3xl shadow-lg border border-church-50 overflow-hidden animate-fade-in">
        <div className="px-6 py-4 bg-church-50 border-b border-church-100 flex justify-between items-center">
            <h3 className="font-bold text-church-800 flex items-center">
                <Book className="mr-2" size={18} />
                {activeCategory} Collection
            </h3>
            <span className="text-xs font-medium text-church-500 bg-church-100 px-2 py-1 rounded-md">
                {filteredHymns.length} Songs
            </span>
        </div>

        {filteredHymns.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <Music className="mx-auto mb-3 opacity-20" size={48} />
            <p>No hymns found matching your search.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredHymns.map((hymn, index) => (
              <button
                key={hymn.id}
                onClick={() => handleSelectHymn(hymn)}
                style={{ animationDelay: `${index * 30}ms` }}
                className="w-full flex items-center justify-between p-5 hover:bg-church-50 transition duration-200 text-left group animate-fade-in"
              >
                <div className="flex items-center space-x-5">
                  <div className="w-10 h-10 rounded-full bg-church-100 text-church-600 flex items-center justify-center font-display font-bold text-sm group-hover:bg-church-600 group-hover:text-white transition duration-300 shadow-sm">
                    {hymn.title.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg group-hover:text-church-700 transition">{hymn.title}</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mt-0.5">{hymn.category}</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-300 group-hover:text-church-500 transition">
                    <span className="text-xs mr-2 font-medium opacity-0 group-hover:opacity-100 transition duration-300 hidden sm:block">View Lyrics</span>
                    <ChevronRight size={20} />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HymnsView;