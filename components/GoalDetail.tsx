
import React from 'react';
import { Goal } from '../types';

interface GoalDetailProps {
  goal: Goal;
  lang: 'en' | 'sw';
  onBack: () => void;
  onUpdateMilestone: (milestoneId: string) => void;
}

const GoalDetail: React.FC<GoalDetailProps> = ({ goal, lang, onBack, onUpdateMilestone }) => {
  return (
    <div className="animate-in slide-in-from-right duration-500 pb-12">
      <button 
        onClick={onBack} 
        className="text-[#4A3728] font-bold flex items-center gap-2 mb-8 group hover:gap-4 transition-all"
      >
        <span className="text-xl">←</span> {lang === 'en' ? 'Return to Dashboard' : 'Rudi Dashibodi'}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Overview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-stone-100 sticky top-8">
            <span className="bg-[#f2e9e1] text-[#4A3728] text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest mb-4 inline-block">
              {goal.category}
            </span>
            <h2 className="text-3xl font-bold text-[#4A3728] mb-4">{goal.title}</h2>
            <p className="text-stone-500 text-base mb-8 leading-relaxed">
              {goal.description}
            </p>
            
            <div className="grid grid-cols-2 gap-4 border-t border-stone-50 pt-8">
              <div className="bg-[#fdfbf7] p-4 rounded-2xl">
                <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-widest mb-1">{lang === 'en' ? 'Timeline' : 'Muda'}</span>
                <span className="font-bold text-[#4A3728] text-lg">{goal.timeline_months} Months</span>
              </div>
              <div className="bg-[#fdfbf7] p-4 rounded-2xl">
                <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-widest mb-1">{lang === 'en' ? 'Current Streak' : 'Mfululizo'}</span>
                <span className="font-bold text-[#2D5A27] text-lg">{goal.streak} Days 🔥</span>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-stone-50 flex items-center justify-between">
               <div>
                 <p className="text-2xl font-black text-[#2D5A27]">{goal.progress}%</p>
                 <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Overall Completion</p>
               </div>
               <div className="w-24 h-24 relative">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="#f3f4f6" strokeWidth="8" fill="transparent" />
                    <circle cx="48" cy="48" r="40" stroke="#2D5A27" strokeWidth="8" fill="transparent" 
                      strokeDasharray={251.2} 
                      strokeDashoffset={251.2 * (1 - goal.progress / 100)} 
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
               </div>
            </div>
          </div>
        </div>

        {/* Right Column: Milestones */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-[#4A3728]">
              {lang === 'en' ? 'The Journey Roadmap' : 'Ramani ya Safari'}
            </h3>
            <span className="text-[10px] bg-[#2D5A27] text-white px-3 py-1 rounded-full font-bold uppercase tracking-widest">
              {goal.milestones.length} Milestones
            </span>
          </div>

          <div className="space-y-6 relative">
            {/* Timeline Vertical Line */}
            <div className="absolute left-[26px] top-6 bottom-6 w-1 bg-stone-100 z-0 hidden sm:block"></div>

            {goal.milestones.map((m, idx) => (
              <div key={m.id} className="relative z-10 flex flex-col sm:flex-row gap-6 group">
                <div 
                  onClick={() => onUpdateMilestone(m.id)}
                  className={`w-14 h-14 rounded-2xl border-4 flex items-center justify-center text-lg font-black cursor-pointer transition-all shrink-0 sm:mt-1 ${
                    m.completed 
                      ? 'bg-[#2D5A27] border-[#2D5A27] text-white' 
                      : 'bg-white border-stone-100 text-stone-300 hover:border-[#2D5A27]'
                  }`}
                >
                  {m.completed ? '✓' : idx + 1}
                </div>
                
                <div className={`bg-white p-8 rounded-[2rem] flex-1 shadow-sm border border-stone-100 transition-all ${m.completed ? 'opacity-60 grayscale' : 'hover:shadow-md'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className={`text-xl font-bold ${m.completed ? 'text-stone-400 line-through' : 'text-[#4A3728]'}`}>
                      {m.title}
                    </h4>
                    <span className="text-[10px] bg-stone-50 text-[#2D5A27] px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-stone-100 whitespace-nowrap">
                      ⏱ {m.duration_weeks} {lang === 'en' ? 'Weeks' : 'Wiki'}
                    </span>
                  </div>
                  
                  {!m.completed && (
                    <div className="mt-6 space-y-6">
                      <div>
                        <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mb-3">{lang === 'en' ? 'Key Actions' : 'Kazi Kuu'}</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {m.tasks.map((task, tidx) => (
                            <li key={tidx} className="text-sm text-stone-600 flex items-start gap-3 bg-[#fdfbf7] p-3 rounded-xl border border-stone-50">
                              <span className="text-[#2D5A27] font-bold">🎯</span>
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-6 border-t border-stone-50">
                         <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest mb-3">{lang === 'en' ? 'Local Resources' : 'Rasilimali za Nairobi'}</p>
                         <div className="flex flex-wrap gap-2">
                            {m.resources.map((res, ridx) => (
                              <a 
                                key={ridx} 
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                className="text-[10px] bg-white text-[#4A3728] px-3 py-1.5 rounded-lg border border-stone-100 font-bold hover:bg-[#4A3728] hover:text-white transition-colors cursor-pointer"
                              >
                                🔗 {res}
                              </a>
                            ))}
                         </div>
                      </div>

                      <button 
                        onClick={() => onUpdateMilestone(m.id)}
                        className="w-full bg-[#f2e9e1] text-[#4A3728] py-3 rounded-xl font-bold text-sm hover:bg-[#2D5A27] hover:text-white transition-all"
                      >
                        {lang === 'en' ? 'Mark Milestone Complete' : 'Kamilisha Hatua'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalDetail;
