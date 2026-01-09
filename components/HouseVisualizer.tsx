
import React from 'react';

interface HouseVisualizerProps {
  progress: number;
  lang: 'en' | 'sw';
}

const HouseVisualizer: React.FC<HouseVisualizerProps> = ({ progress, lang }) => {
  const totalBricks = 20;
  const activeBricks = Math.floor((progress / 100) * totalBricks);

  return (
    <div className="bg-[#f2e9e1] p-6 rounded-2xl border-2 border-[#d9c5b2] mb-6">
      <h3 className="text-[#4A3728] font-bold mb-4 text-center">
        {lang === 'en' ? 'Your Progress: Building Your House' : 'Maendeleo Yako: Kujenga Nyumba Yako'}
      </h3>
      
      <div className="relative h-48 w-full flex flex-col-reverse items-center justify-start gap-1">
        {/* Foundation */}
        <div className="w-48 h-4 bg-[#8B4513] rounded-sm"></div>

        {/* Bricks Grid */}
        <div className="grid grid-cols-4 gap-1 w-40">
          {Array.from({ length: totalBricks }).map((_, i) => (
            <div
              key={i}
              className={`h-6 rounded-sm transition-all duration-1000 ${
                i < activeBricks ? 'bg-[#E2725B] shadow-sm' : 'bg-stone-300'
              }`}
            />
          ))}
        </div>

        {/* Roof (Appears at > 90%) */}
        <div className={`transition-all duration-1000 ${progress >= 90 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="w-48 h-0 border-l-[96px] border-l-transparent border-r-[96px] border-r-transparent border-bottom-[40px] border-b-[#4A3728]"></div>
        </div>

        {/* Milestone Marker */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-right">
            <span className="text-3xl font-bold text-[#2D5A27]">{progress}%</span>
            <p className="text-[10px] text-stone-500">{lang === 'en' ? 'Complete' : 'Imekamilika'}</p>
        </div>
      </div>

      <div className="mt-4 flex justify-between text-[10px] font-bold text-[#4A3728] uppercase tracking-widest">
        <span>{lang === 'en' ? 'Foundation' : 'Msingi'}</span>
        <span>{lang === 'en' ? 'Finishing' : 'Ukamilishaji'}</span>
      </div>
    </div>
  );
};

export default HouseVisualizer;
