import React, { useState, useEffect, useMemo } from 'react';
import { Trophy, RefreshCcw, Filter, Layers, Monitor, Database } from 'lucide-react';
import { FRONTEND_PHASES, BACKEND_PHASES } from './constants';
import { Phase, Task, TaskHistory } from './types';

// Components Import
import { Navbar } from './components/Navbar';
import { MobileTabBar } from './components/MobileTabBar';
import { StatCard } from './components/StatCard';
import { PhaseSection } from './components/PhaseSection';
import { TaskDetailsModal } from './components/TaskDetailsModal';
import { SpecView } from './components/SpecView';

// --- Main App ---

export default function App() {
  const [activeRoadmap, setActiveRoadmap] = useState<'frontend' | 'backend' | 'specs'>('frontend');
  const [phases, setPhases] = useState<Phase[]>([]);
  const [openPhases, setOpenPhases] = useState<number[]>([1]); 
  const [hideCompleted, setHideCompleted] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Initialize data
  useEffect(() => {
    // If specs, we don't need phases logic really, but we keep it for when user switches back
    const basePhases = activeRoadmap === 'backend' ? BACKEND_PHASES : FRONTEND_PHASES;
    const saved = localStorage.getItem('roadmap-progress');
    let merged = basePhases;

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        merged = basePhases.map(p => ({
          ...p,
          tasks: p.tasks.map(t => {
            const stored = parsed[t.id];
            let isCompleted = false;
            let notes = '';
            let history: TaskHistory[] = [];

            if (typeof stored === 'boolean') {
                // Backward compatibility for v1 storage
                isCompleted = stored;
            } else if (stored && typeof stored === 'object') {
                isCompleted = stored.isCompleted;
                notes = stored.notes || '';
                history = stored.history || [];
            }

            return {
                ...t,
                isCompleted,
                notes,
                history
            };
          })
        }));
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }
    setPhases(merged);
  }, [activeRoadmap]);

  // Keep selectedTask in sync
  useEffect(() => {
    if (selectedTask) {
        const found = phases.flatMap(p => p.tasks).find(t => t.id === selectedTask.id);
        if (found) setSelectedTask(found);
    }
  }, [phases]);

  const saveProgress = (currentPhases: Phase[]) => {
    const savedData: Record<string, any> = {};
    // We need to merge with existing local storage to avoid overwriting other roadmap data if we only have current map
    // For simplicity in this version, we assume we load/save everything. 
    // Ideally, we should read full LS, update current keys, write back.
    // But since phases ID are unique (F1.1, B1.1), we can just merge.
    const prevSaved = localStorage.getItem('roadmap-progress');
    let allData = prevSaved ? JSON.parse(prevSaved) : {};

    currentPhases.forEach(p => p.tasks.forEach(t => {
        allData[t.id] = {
          isCompleted: t.isCompleted,
          notes: t.notes || '',
          history: t.history || []
        };
    }));
    
    localStorage.setItem('roadmap-progress', JSON.stringify(allData));
  };

  const toggleTask = (taskId: string) => {
    const newPhases = phases.map(p => ({
      ...p,
      tasks: p.tasks.map(t => {
        if (t.id === taskId) {
            const newStatus = !t.isCompleted;
            const newHistoryItem: TaskHistory = {
                date: new Date().toISOString(),
                action: newStatus ? 'completed' : 'uncompleted'
            };
            return { 
                ...t, 
                isCompleted: newStatus,
                history: [...(t.history || []), newHistoryItem] 
            };
        }
        return t;
      })
    }));
    setPhases(newPhases);
    saveProgress(newPhases);
  };

  const saveNotes = (taskId: string, notes: string) => {
    const newPhases = phases.map(p => ({
        ...p,
        tasks: p.tasks.map(t => t.id === taskId ? { ...t, notes } : t)
      }));
      setPhases(newPhases);
      saveProgress(newPhases);
  };

  const togglePhase = (phaseId: number) => {
    setOpenPhases(prev => 
      prev.includes(phaseId) ? prev.filter(id => id !== phaseId) : [...prev, phaseId]
    );
  };

  const resetProgress = () => {
    if (confirm("Voulez-vous vraiment réinitialiser toute la progression ?")) {
      localStorage.removeItem('roadmap-progress');
      setPhases(activeRoadmap === 'frontend' ? FRONTEND_PHASES : BACKEND_PHASES);
    }
  };

  // Stats
  const allTasks = useMemo(() => phases.flatMap(p => p.tasks), [phases]);
  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter(t => t.isCompleted).length;
  const progressPercent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const isBackend = activeRoadmap === 'backend';

  return (
    <div className={theme}>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500/30 transition-colors duration-300">
        
        <Navbar 
          activeRoadmap={activeRoadmap} 
          setActiveRoadmap={setActiveRoadmap}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main className="pt-20 pb-24 md:pb-12 px-4 md:px-8 max-w-5xl mx-auto space-y-8">
          
          {activeRoadmap === 'specs' ? (
             <SpecView />
          ) : (
             <>
              {/* Header Actions */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                 <div className="flex flex-col">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      Vue d'ensemble
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {isBackend ? 'Développement Backend & API' : 'Développement Frontend & UI'}
                    </p>
                 </div>

                 <div className="flex gap-3 w-full sm:w-auto">
                   <button 
                    onClick={() => setHideCompleted(!hideCompleted)}
                    className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${hideCompleted ? 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white' : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-750'}`}
                  >
                    <Filter className="w-4 h-4" />
                    <span>{hideCompleted ? 'Tout afficher' : 'Masquer terminés'}</span>
                  </button>
                  <button 
                    onClick={resetProgress}
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-slate-400 hover:text-red-500 hover:border-red-200 dark:hover:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors text-sm font-medium"
                  >
                    <RefreshCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatCard 
                      title="Progression" 
                      value={`${progressPercent}%`} 
                      subtext={`${completedTasks}/${totalTasks} tâches terminées`}
                      icon={Trophy}
                      colorClass={isBackend ? "text-emerald-500 dark:text-emerald-400" : "text-indigo-500 dark:text-indigo-400"}
                      bgClass={isBackend ? "bg-emerald-100 dark:bg-emerald-400/10" : "bg-indigo-100 dark:bg-indigo-400/10"}
                  />
                  <StatCard 
                      title="Phase Actuelle" 
                      value={`Phase ${phases.find(p => !p.tasks.every(t => t.isCompleted))?.id || (phases.length > 0 ? 'Terminée' : '-')}`} 
                      subtext={isBackend ? "Supabase + Genkit" : "Next.js + UI"}
                      icon={Layers}
                      colorClass="text-blue-500 dark:text-blue-400"
                      bgClass="bg-blue-100 dark:bg-blue-400/10"
                  />
                   <StatCard 
                      title={isBackend ? "Points de Synchro" : "Dépendances Backend"}
                      value={allTasks.filter(t => t.backendDep !== '-').length} 
                      subtext={isBackend ? "Tâches bloquantes pour Frontend" : "Tâches en attente du Backend"}
                      icon={isBackend ? Monitor : Database}
                      colorClass="text-orange-500 dark:text-orange-400"
                      bgClass="bg-orange-100 dark:bg-orange-400/10"
                  />
              </div>

              {/* Global Progress Bar */}
              <div className="bg-white dark:bg-slate-800/30 rounded-full p-1 border border-gray-200 dark:border-slate-700/50 shadow-sm">
                  <div className="w-full h-3 bg-gray-100 dark:bg-slate-900 rounded-full overflow-hidden relative">
                       <div 
                          className={`h-full transition-all duration-700 ease-out ${isBackend ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400' : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-400'}`}
                          style={{ width: `${progressPercent}%` }}
                      />
                  </div>
              </div>

              {/* Phases List */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 pb-2 border-b border-gray-200 dark:border-slate-800">
                    <span className={`px-2 py-0.5 rounded text-xs uppercase tracking-wider font-bold ${isBackend ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'}`}>
                      {isBackend ? 'Backend Roadmap' : 'Frontend Roadmap'}
                    </span>
                    <span className="mx-2">•</span>
                    <span>{isBackend ? 'Architecture & API (Supabase / Genkit)' : 'Client-side (Next.js 15 / UI)'}</span>
                </div>

                {phases.map(phase => {
                    const displayedTasks = hideCompleted 
                      ? phase.tasks.filter(t => !t.isCompleted)
                      : phase.tasks;
                    
                    return (
                        <PhaseSection 
                            key={phase.id}
                            phase={phase}
                            tasks={displayedTasks}
                            onToggleTask={toggleTask}
                            onSelectTask={setSelectedTask}
                            isOpen={openPhases.includes(phase.id)}
                            onTogglePhase={() => togglePhase(phase.id)}
                            isBackendMode={isBackend}
                        />
                    );
                })}
                
                {hideCompleted && allTasks.filter(t => !t.isCompleted).length === 0 && (
                  <div className="text-center py-20 bg-white dark:bg-slate-800/20 rounded-xl border border-dashed border-gray-300 dark:border-slate-700 shadow-sm">
                    <Trophy className="w-16 h-16 text-emerald-500 mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Tout est prêt !</h3>
                    <p className="text-slate-500 dark:text-slate-400">Il n'y a plus aucune tâche en attente.</p>
                    <button onClick={() => setHideCompleted(false)} className="mt-4 text-indigo-600 dark:text-indigo-400 hover:underline">Voir les tâches terminées</button>
                  </div>
                )}
              </div>
             </>
          )}

          <footer className="pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
              <p>Généré pour le projet SaaS Next.js + Supabase</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                  <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                      <span>Frontend</span>
                  </div>
                   <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span>Backend</span>
                  </div>
                  <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                      <span>Specs</span>
                  </div>
              </div>
          </footer>
        </main>

        <MobileTabBar activeRoadmap={activeRoadmap} setActiveRoadmap={setActiveRoadmap} />

        {/* Modals */}
        <TaskDetailsModal 
          task={selectedTask}
          isOpen={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          onToggle={toggleTask}
          onSaveNotes={saveNotes}
          isBackendMode={isBackend}
        />
      </div>
    </div>
  );
}