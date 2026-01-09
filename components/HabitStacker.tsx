
import React from 'react';
import { Habit } from '../types';

interface HabitStackerProps {
  habits: Habit[];
  onToggleHabit: (habitId: string) => void;
  onAddHabit: () => void;
  lang: 'en' | 'sw';
}

const HabitStacker: React.FC<HabitStackerProps> = ({ habits, onToggleHabit, onAddHabit, lang }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-[#4A3728]">
            {lang === 'en' ? 'Habit Stacks' : 'Mkusanyiko wa Tabia'}
          </h2>
          <p className="text-stone-400 text-sm">{lang === 'en' ? 'Stacking routines for better results.' : 'Panga tabia zako kwa matokeo bora.'}</p>
        </div>
        <button 
          onClick={onAddHabit}
          className="bg-[#2D5A27] text-white px-6 py-2 rounded-xl font-bold text-sm shadow-md"
        >
          {lang === 'en' ? '+ New Stack' : '+ Mpya'}
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="bg-white p-12 rounded-[2.5rem] border-2 border-dashed border-stone-100 flex flex-col items-center text-center">
          <span className="text-5xl mb-6">🧱</span>
          <p className="text-stone-400 font-medium max-w-xs mb-8">
            {lang === 'en' 
              ? "Link new habits to things you already do daily. It's the secret to consistency!" 
              : "Unganisha tabia mpya na mambo unayofanya kila siku."}
          </p>
          <button onClick={onAddHabit} className="text-[#2D5A27] font-black underline uppercase tracking-widest text-xs">
            Create your first stack
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {habits.map((habit) => (
            <div 
              key={habit.id}
              className="bg-white p-8 rounded-[2rem] border border-stone-100 shadow-sm relative overflow-hidden group"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-[10px] font-black text-[#2D5A27] uppercase tracking-widest mb-1">
                    {lang === 'en' ? 'The Stack' : 'Mkusanyiko'}
                  </p>
                  <h3 className="text-xl font-black text-[#4A3728] leading-tight">
                    After I <span className="text-[#2D5A27]">{habit.trigger}</span>,
                    <br />
                    I will <span className="text-[#E2725B]">{habit.name}</span>
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-[#E2725B]">{habit.streak}</div>
                  <div className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">Day Streak</div>
                </div>
              </div>

              {/* Context Aware Badges */}
              <div className="flex gap-2 mb-8">
                {habit.time && (
                  <span className="text-[10px] bg-stone-50 text-stone-400 px-3 py-1 rounded-full border border-stone-100">
                    ⏰ {habit.time}
                  </span>
                )}
                {habit.location && (
                  <span className="text-[10px] bg-stone-50 text-stone-400 px-3 py-1 rounded-full border border-stone-100">
                    📍 {habit.location}
                  </span>
                )}
              </div>

              {/* Habit Chain Visualization */}
              <div className="mb-8">
                <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest mb-3">Habit Chain</p>
                <div className="flex gap-2">
                  {[...Array(7)].map((_, i) => (
                    <div 
                      key={i}
                      className={`w-4 h-4 rounded-full transition-all duration-500 ${
                        i < (habit.streak % 7) || (i === 6 && habit.streak >= 7)
                          ? 'bg-[#2D5A27] scale-110 shadow-sm' 
                          : 'bg-stone-100'
                      } ${i === habit.streak % 7 ? 'animate-pulse' : ''}`}
                    />
                  ))}
                  <div className="ml-2 text-[10px] font-bold text-stone-300 flex items-center">
                    {lang === 'en' ? 'DON\'T BREAK THE CHAIN' : 'USIKATE MNYORORO'}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onToggleHabit(habit.id)}
                className={`w-full py-4 rounded-2xl font-black transition-all ${
                  habit.completedToday 
                    ? 'bg-stone-50 text-stone-300 cursor-default' 
                    : 'bg-[#4A3728] text-white hover:bg-[#2D5A27] shadow-lg active:scale-95'
                }`}
              >
                {habit.completedToday 
                  ? (lang === 'en' ? 'COMPLETED TODAY ✓' : 'IMEKAMILIKA LEO ✓')
                  : (lang === 'en' ? 'I DID THIS! 🚀' : 'NIMEFANYA! 🚀')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HabitStacker;
