
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: 'en' | 'sw';
  toggleLang: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, lang, toggleLang }) => {
  const navItems = [
    { id: 'dashboard', label_en: 'Dashboard', label_sw: 'Dashibodi', icon: '🏠' },
    { id: 'goals', label_en: 'Goals', label_sw: 'Malengo', icon: '🎯' },
    { id: 'habits', label_en: 'Habits', label_sw: 'Tabia', icon: '🧱' },
    { id: 'community', label_en: 'Community', label_sw: 'Jamii', icon: '🤝' },
    { id: 'profile', label_en: 'Profile', label_sw: 'Wasifu', icon: '👤' },
  ];

  return (
    <div className="flex h-screen bg-[#fdfbf7] text-stone-900 overflow-hidden">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-[#4A3728] text-white shrink-0 shadow-2xl">
        <div className="p-8">
          <h1 className="text-3xl font-bold tracking-tight">Mlengo</h1>
          <p className="text-xs opacity-70 mt-1 uppercase tracking-widest font-bold">
            {lang === 'en' ? 'Build Your Better Self' : 'Jenga Nafsi Yako Bora'}
          </p>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-white/10 text-white shadow-inner' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{lang === 'en' ? item.label_en : item.label_sw}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10">
          <button 
            onClick={toggleLang}
            className="w-full bg-white/10 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-white/20 transition-colors"
          >
            {lang === 'en' ? 'Switch to Swahili' : 'Badili hadi Kiingereza'}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden p-4 bg-[#4A3728] text-white flex justify-between items-center shrink-0">
          <div>
            <h1 className="text-xl font-bold tracking-tight">Mlengo</h1>
          </div>
          <button 
            onClick={toggleLang}
            className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
          >
            {lang === 'en' ? 'SW' : 'EN'}
          </button>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>

        {/* Bottom Navigation for Mobile */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 flex justify-around p-3 z-50 pb-safe">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center transition-all ${
                activeTab === item.id ? 'text-[#2D5A27] scale-110' : 'text-stone-400'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[10px] font-medium mt-1">
                {lang === 'en' ? item.label_en : item.label_sw}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Layout;
