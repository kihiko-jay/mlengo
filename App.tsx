
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import GoalWizard from './components/GoalWizard';
import GoalDetail from './components/GoalDetail';
import HabitStacker from './components/HabitStacker';
import HabitWizard from './components/HabitWizard';
import { Goal, Habit } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState<'en' | 'sw'>('en');
  const [goals, setGoals] = useState<Goal[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isHabitWizardOpen, setIsHabitWizardOpen] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  // Initialize from LocalStorage
  useEffect(() => {
    const savedGoals = localStorage.getItem('mlengo_goals');
    if (savedGoals) setGoals(JSON.parse(savedGoals));
    
    const savedHabits = localStorage.getItem('mlengo_habits');
    if (savedHabits) {
      const parsedHabits = JSON.parse(savedHabits);
      // Reset completedToday if it's a new day
      const today = new Date().toDateString();
      const updatedHabits = parsedHabits.map((h: Habit) => ({
        ...h,
        completedToday: h.history.includes(today)
      }));
      setHabits(updatedHabits);
    }
  }, []);

  const saveGoals = (newGoals: Goal[]) => {
    setGoals(newGoals);
    localStorage.setItem('mlengo_goals', JSON.stringify(newGoals));
  };

  const saveHabits = (newHabits: Habit[]) => {
    setHabits(newHabits);
    localStorage.setItem('mlengo_habits', JSON.stringify(newHabits));
  };

  const handleAddGoal = (goal: Goal) => {
    saveGoals([...goals, goal]);
    setIsWizardOpen(false);
  };

  const handleAddHabit = (habit: Habit) => {
    saveHabits([...habits, habit]);
    setIsHabitWizardOpen(false);
  };

  const handleToggleHabit = (habitId: string) => {
    const today = new Date().toDateString();
    const newHabits = habits.map(h => {
      if (h.id === habitId && !h.completedToday) {
        return {
          ...h,
          completedToday: true,
          streak: h.streak + 1,
          history: [...h.history, today]
        };
      }
      return h;
    });
    saveHabits(newHabits);
  };

  const handleUpdateMilestone = (milestoneId: string) => {
    if (!selectedGoalId) return;
    const newGoals = goals.map(g => {
      if (g.id === selectedGoalId) {
        const newMilestones = g.milestones.map(m => 
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const completedCount = newMilestones.filter(m => m.completed).length;
        const progress = Math.round((completedCount / newMilestones.length) * 100);
        return { ...g, milestones: newMilestones, progress };
      }
      return g;
    });
    saveGoals(newGoals);
  };

  const toggleLang = () => setLang(prev => prev === 'en' ? 'sw' : 'en');
  const selectedGoal = goals.find(g => g.id === selectedGoalId);

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={(tab) => {
        setActiveTab(tab);
        setSelectedGoalId(null);
      }}
      lang={lang}
      toggleLang={toggleLang}
    >
      {selectedGoal ? (
        <GoalDetail 
          goal={selectedGoal} 
          lang={lang} 
          onBack={() => setSelectedGoalId(null)}
          onUpdateMilestone={handleUpdateMilestone}
        />
      ) : activeTab === 'dashboard' ? (
        <Dashboard 
          goals={goals} 
          lang={lang} 
          onAddGoal={() => setIsWizardOpen(true)}
          onGoalClick={(g) => setSelectedGoalId(g.id)}
        />
      ) : activeTab === 'goals' ? (
        <Dashboard 
          goals={goals} 
          lang={lang} 
          onAddGoal={() => setIsWizardOpen(true)}
          onGoalClick={(g) => setSelectedGoalId(g.id)}
        />
      ) : activeTab === 'habits' ? (
        <HabitStacker 
          habits={habits}
          lang={lang}
          onAddHabit={() => setIsHabitWizardOpen(true)}
          onToggleHabit={handleToggleHabit}
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-stone-400 space-y-4">
          <span className="text-4xl">🚧</span>
          <p className="font-bold text-sm uppercase tracking-widest text-center px-4">
            {lang === 'en' ? 'Community & Marketplace Coming Soon' : 'Vipengele vya Jamii Vinakuja'}
          </p>
        </div>
      )}

      {isWizardOpen && (
        <GoalWizard 
          lang={lang} 
          onComplete={handleAddGoal} 
          onCancel={() => setIsWizardOpen(false)} 
        />
      )}

      {isHabitWizardOpen && (
        <HabitWizard 
          lang={lang}
          onComplete={handleAddHabit}
          onCancel={() => setIsHabitWizardOpen(false)}
        />
      )}
    </Layout>
  );
};

export default App;
