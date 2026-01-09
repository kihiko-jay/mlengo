
import React, { useState } from 'react';
import { Habit } from '../types';

interface HabitWizardProps {
  onComplete: (habit: Habit) => void;
  onCancel: () => void;
  lang: 'en' | 'sw';
}

const HabitWizard: React.FC<HabitWizardProps> = ({ onComplete, onCancel, lang }) => {
  const [name, setName] = useState('');
  const [trigger, setTrigger] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');

  const handleSave = () => {
    if (!name || !trigger) return;
    
    const newHabit: Habit = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      trigger,
      time,
      location,
      streak: 0,
      completedToday: false,
      history: []
    };
    onComplete(newHabit);
  };

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <h2 className="text-2xl font-black text-[#4A3728] mb-6 text-center">
          {lang === 'en' ? 'Stack a New Habit' : 'Anza Tabia Mpya'}
        </h2>

        <div className="space-y-6">
          <div className="bg-[#fdfbf7] p-6 rounded-2xl border-2 border-dashed border-[#d9c5b2]">
            <p className="text-xs font-bold text-[#4A3728] uppercase tracking-widest mb-4 opacity-60">The Formula</p>
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-black text-[#2D5A27]">AFTER I... (Current Routine)</span>
                <input 
                  type="text"
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g., Drink my morning tea' : 'k.m., Kunywa chai ya asubuhi'}
                  className="w-full p-3 bg-white border border-stone-100 rounded-xl outline-none focus:border-[#2D5A27]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-black text-[#E2725B]">I WILL... (New Habit)</span>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g., Read 1 page of a book' : 'k.m., Kusoma ukurasa 1 wa kitabu'}
                  className="w-full p-3 bg-white border border-stone-100 rounded-xl outline-none focus:border-[#E2725B]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Time Reminder</label>
              <input 
                type="time" 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-3 bg-[#fdfbf7] rounded-xl text-sm outline-none border border-transparent focus:border-[#4A3728]"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Location Context</label>
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., At the office"
                className="w-full p-3 bg-[#fdfbf7] rounded-xl text-sm outline-none border border-transparent focus:border-[#4A3728]"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button onClick={onCancel} className="flex-1 py-4 text-stone-400 font-bold">
              {lang === 'en' ? 'Cancel' : 'Ghairi'}
            </button>
            <button 
              onClick={handleSave}
              disabled={!name || !trigger}
              className="flex-[2] bg-[#4A3728] text-white py-4 rounded-2xl font-black shadow-lg hover:scale-105 active:scale-95 disabled:opacity-30 transition-all"
            >
              {lang === 'en' ? 'Stack It' : 'Hifadhi'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitWizard;
