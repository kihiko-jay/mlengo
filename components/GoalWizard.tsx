
import React, { useState } from 'react';
import { breakdownGoal } from '../services/geminiService';
import { Goal, GoalCategory, Difficulty } from '../types';

interface GoalWizardProps {
  onComplete: (goal: Goal) => void;
  onCancel: () => void;
  lang: 'en' | 'sw';
}

const GoalWizard: React.FC<GoalWizardProps> = ({ onComplete, onCancel, lang }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    try {
      const breakdown = await breakdownGoal(input);
      
      const newGoal: Goal = {
        id: Math.random().toString(36).substr(2, 9),
        title: breakdown.goal,
        description: input,
        category: GoalCategory.BUSINESS,
        difficulty: Difficulty.BEGINNER,
        timeline_months: breakdown.timeline_months,
        progress: 0,
        streak: 0,
        created_at: new Date().toISOString(),
        milestones: breakdown.milestones.map((m, idx) => ({
          id: idx.toString(),
          title: m.title,
          duration_weeks: m.duration_weeks,
          tasks: m.tasks,
          resources: m.resources,
          completed: false
        }))
      };
      
      onComplete(newGoal);
    } catch (error) {
      console.error("Failed to breakdown goal", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-3xl font-black text-[#4A3728] mb-2">
              {lang === 'en' ? 'New Aspiration' : 'Lengo Jipya'}
            </h2>
            <p className="text-stone-400 text-sm">
              {lang === 'en' 
                ? 'Describe what you want to achieve.' 
                : 'Eleza unachotaka kufikia.'}
            </p>
          </div>
          <button onClick={onCancel} className="text-stone-300 hover:text-stone-500 text-2xl font-bold">×</button>
        </div>
        
        <div className="space-y-6">
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'en' ? 'e.g., "I want to start a side hustle selling organic honey in Westlands..." ' : 'k.m., "Nataka kuanzisha biashara ya asali kule Westlands..." '}
              className="w-full h-48 p-6 bg-[#fdfbf7] border-2 border-stone-100 rounded-[1.5rem] focus:border-[#2D5A27] focus:bg-white transition-all outline-none resize-none text-lg text-stone-700 placeholder:text-stone-300"
            />
            <div className="absolute right-6 bottom-6 flex items-center gap-2 pointer-events-none">
              <span className="text-[10px] font-bold text-stone-300 uppercase tracking-widest">AI Assisted</span>
              <span className="text-xl">✨</span>
            </div>
          </div>

          <div className="bg-[#f2e9e1] p-4 rounded-xl flex gap-3 items-center">
            <span className="text-2xl">💡</span>
            <p className="text-xs text-[#4A3728] font-medium leading-relaxed">
              {lang === 'en' 
                ? "Mlengo's AI will automatically break this down into actionable Kenyan-context milestones." 
                : "Mlengo AI itavunja lengo hili moja kwa moja kuwa hatua za kutekelezeka nchini Kenya."}
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              onClick={onCancel}
              className="flex-1 py-4 text-stone-400 font-bold hover:text-stone-600 transition-colors"
            >
              {lang === 'en' ? 'Nevermind' : 'Sahau'}
            </button>
            <button
              disabled={!input.trim() || isLoading}
              onClick={handleCreate}
              className={`flex-[2] py-4 rounded-2xl font-black text-white shadow-lg transition-all flex items-center justify-center gap-3 ${
                isLoading ? 'bg-stone-400 cursor-not-allowed' : 'bg-[#2D5A27] hover:bg-[#1e3d1a] hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{lang === 'en' ? 'Crafting Journey...' : 'Inatengeneza Safari...'}</span>
                </>
              ) : (
                <>
                  <span>{lang === 'en' ? 'Break it Down' : 'Vunja Lengo'}</span>
                  <span className="text-xl">🚀</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalWizard;
