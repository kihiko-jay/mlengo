
import React, { useEffect, useState } from 'react';
import { Goal, Habit } from '../types';
import HouseVisualizer from './HouseVisualizer';
import { getDailyCoachMessage } from '../services/geminiService';

interface DashboardProps {
  goals: Goal[];
  lang: 'en' | 'sw';
  onAddGoal: () => void;
  onGoalClick: (goal: Goal) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ goals, lang, onAddGoal, onGoalClick }) => {
  const [coachMsg, setCoachMsg] = useState<string>('');
  const [isMsgLoading, setIsMsgLoading] = useState(false);
  const [todaysHabits, setTodaysHabits] = useState<Habit[]>([]);

  useEffect(() => {
    const fetchMsg = async () => {
      if (goals.length > 0) {
        setIsMsgLoading(true);
        const msg = await getDailyCoachMessage(goals[0].title, lang);
        setCoachMsg(msg || '');
        setIsMsgLoading(false);
      }
    };
    fetchMsg();

    const savedHabits = localStorage.getItem('mlengo_habits');
    if (savedHabits) {
      setTodaysHabits(JSON.parse(savedHabits).slice(0, 3));
    }
  }, [goals, lang]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Stats and Coach */}
        <div className="lg:col-span-8 space-y-8">
          {/* Welcome Card */}
          <section className="bg-[#2D5A27] p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-2">
                {lang === 'en' ? 'Habari, Success Builder!' : 'Habari, Mjenzi wa Mafanikio!'}
              </h2>
              <p className="text-lg opacity-80 mb-6 max-w-lg">
                {lang === 'en' ? 'Your journey to success continues. You have habits to stack today.' : 'Safari yako ya mafanikio inaendelea. Una tabia za kupanga leo.'}
              </p>
              <div className="flex gap-6">
                <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl flex flex-col items-center min-w-[100px]">
                  <span className="text-2xl font-bold">5</span>
                  <span className="text-xs uppercase font-bold tracking-widest opacity-80">{lang === 'en' ? 'Streak' : 'Mfululizo'}</span>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl flex flex-col items-center min-w-[100px]">
                  <span className="text-2xl font-bold">12</span>
                  <span className="text-xs uppercase font-bold tracking-widest opacity-80">{lang === 'en' ? 'Tasks' : 'Kazi'}</span>
                </div>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 text-[12rem] opacity-10 select-none">🦁</div>
          </section>

          {/* Habit Stack Shortcut */}
          {todaysHabits.length > 0 && (
            <section className="bg-[#f2e9e1] p-6 rounded-[2rem] border border-[#d9c5b2]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-black text-[#4A3728] uppercase text-xs tracking-widest">Today's Habits</h3>
                <span className="text-[10px] font-bold text-[#2D5A27] uppercase">{todaysHabits.filter(h => h.completedToday).length}/{todaysHabits.length} Done</span>
              </div>
              <div className="space-y-3">
                {todaysHabits.map(h => (
                  <div key={h.id} className="bg-white/60 p-3 rounded-xl flex items-center justify-between">
                    <p className="text-xs font-bold text-[#4A3728]">After {h.trigger} → {h.name}</p>
                    <span className={h.completedToday ? 'text-[#2D5A27]' : 'text-stone-300'}>{h.completedToday ? '✓' : '○'}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Main Visual Progress */}
          {goals.length > 0 ? (
            <HouseVisualizer progress={goals[0].progress} lang={lang} />
          ) : (
            <div className="bg-white border-4 border-dashed border-stone-100 p-12 rounded-[2rem] flex flex-col items-center justify-center text-center">
              <span className="text-6xl mb-6">✨</span>
              <p className="text-stone-400 text-xl font-medium mb-8 max-w-sm">
                {lang === 'en' 
                  ? 'No active goals. Start building your future today!' 
                  : 'Hakuna malengo. Anza kujenga maisha yako leo!'}
              </p>
              <button 
                onClick={onAddGoal}
                className="bg-[#E2725B] text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-lg hover:scale-105 transition-transform"
              >
                {lang === 'en' ? '+ Create Your First Goal' : '+ Unda Lengo la Kwanza'}
              </button>
            </div>
          )}
        </div>

        {/* Right Column: AI Coach and Context */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl bg-[#fdfbf7] p-2 rounded-xl">🤖</span>
              <div>
                <h3 className="font-bold text-[#4A3728]">{lang === 'en' ? 'Coach Mlengo' : 'Kocha Mlengo'}</h3>
                <p className="text-[10px] text-[#2D5A27] font-bold uppercase tracking-widest">AI Personal Coach</p>
              </div>
            </div>
            <div className="bg-[#fdfbf7] p-6 rounded-2xl text-base italic text-stone-700 leading-relaxed border border-stone-50">
              {isMsgLoading ? (
                <div className="animate-pulse space-y-3">
                  <div className="h-3 bg-stone-200 rounded w-full"></div>
                  <div className="h-3 bg-stone-200 rounded w-5/6"></div>
                </div>
              ) : (
                coachMsg || (lang === 'en' ? "Focus on one brick today. In Nairobi, we say 'Kidogo kidogo hujaza kibaba'. You're doing great!" : "Lenga tofali moja leo. Kidogo kidogo hujaza kibaba. Unafanya vizuri sana!")
              )}
            </div>
          </section>

          <section className="bg-[#4A3728] p-6 rounded-[2rem] text-white overflow-hidden relative">
            <h3 className="font-bold mb-2">Weekly Inspiration</h3>
            <p className="text-sm opacity-80">Nairobi is a city of dreams. Don't let yours be just dreams.</p>
            <div className="mt-4 flex -space-x-2">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full bg-stone-500 border-2 border-[#4A3728] flex items-center justify-center text-[10px] font-bold">
                   U{i}
                 </div>
               ))}
               <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-[#4A3728] flex items-center justify-center text-[10px] font-bold">
                 +12
               </div>
            </div>
          </section>
        </div>
      </div>

      {/* Goal List Section */}
      <section className="mt-12">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h3 className="text-2xl font-bold text-[#4A3728]">
              {lang === 'en' ? 'Your Active Goals' : 'Malengo Yako Yanayoendelea'}
            </h3>
            <p className="text-sm text-stone-400">Keep track of your milestones.</p>
          </div>
          <button 
            onClick={onAddGoal}
            className="hidden md:block bg-[#2D5A27] text-white px-6 py-2 rounded-xl font-bold text-sm shadow-md hover:bg-[#1e3d1a] transition-all"
          >
            {lang === 'en' ? '+ New Goal' : '+ Lengo Jipya'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => (
            <div 
              key={goal.id} 
              onClick={() => onGoalClick(goal)}
              className="group bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm flex flex-col cursor-pointer hover:border-[#2D5A27] hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-14 h-14 bg-[#f2e9e1] rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {goal.category === 'business' ? '💼' : '🎓'}
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-[#2D5A27]">{goal.progress}%</div>
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">{lang === 'en' ? 'Progress' : 'Maendeleo'}</div>
                </div>
              </div>
              
              <h4 className="font-bold text-lg text-[#4A3728] mb-1 group-hover:text-[#2D5A27] transition-colors">{goal.title}</h4>
              <p className="text-xs text-stone-500 mb-6 line-clamp-2">{goal.description}</p>
              
              <div className="mt-auto space-y-4">
                <div className="w-full h-2 bg-stone-50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#2D5A27] rounded-full transition-all duration-1000" 
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-stone-400 font-bold uppercase tracking-widest">
                  <span>{goal.timeline_months} {lang === 'en' ? 'Months' : 'Miezi'}</span>
                  <span>{goal.milestones.length} {lang === 'en' ? 'Steps' : 'Hatua'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
