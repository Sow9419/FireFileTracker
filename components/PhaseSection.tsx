import React from 'react';
import { CheckCircle2, Server, Monitor, ChevronUp, ChevronDown } from 'lucide-react';
import { Phase, Task } from '../types';
import { TaskRow } from './TaskRow';
import { ProgressBar } from './ProgressBar';

interface PhaseSectionProps {
  phase: Phase;
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onSelectTask: (task: Task) => void;
  isOpen: boolean;
  onTogglePhase: () => void;
  isBackendMode: boolean;
}

export const PhaseSection = ({ 
  phase, 
  tasks, 
  onToggleTask,
  onSelectTask,
  isOpen,
  onTogglePhase,
  isBackendMode
}: PhaseSectionProps) => {
  const totalTasks = phase.tasks.length;
  const completedCount = phase.tasks.filter(t => t.isCompleted).length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);
  const isAllDone = totalTasks > 0 && completedCount === totalTasks;

  // Styling Logic
  const getStyles = () => {
    if (isAllDone) {
      return {
        container: "border-green-200 dark:border-green-900/50 bg-green-50 dark:bg-green-950/10",
        iconBox: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400 border-green-200 dark:border-green-500/30",
        title: "text-green-800 dark:text-green-400",
        progress: "bg-green-500",
        Icon: CheckCircle2
      };
    }
    if (isBackendMode) {
      return {
        container: "border-emerald-200 dark:border-emerald-800/40 bg-gradient-to-br from-white to-emerald-50/50 dark:from-slate-800 dark:to-emerald-900/10 hover:border-emerald-300 dark:hover:border-emerald-700/50",
        iconBox: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20",
        title: "text-slate-900 dark:text-white",
        progress: "bg-emerald-500",
        Icon: Server
      };
    }
    return {
      container: "border-indigo-200 dark:border-indigo-800/40 bg-gradient-to-br from-white to-indigo-50/50 dark:from-slate-800 dark:to-indigo-900/10 hover:border-indigo-300 dark:hover:border-indigo-700/50",
      iconBox: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20",
      title: "text-slate-900 dark:text-white",
      progress: "bg-indigo-500",
      Icon: Monitor
    };
  };

  const styles = getStyles();
  const StatusIcon = styles.Icon;

  return (
    <div className={`rounded-xl border transition-all duration-300 overflow-hidden shadow-sm ${styles.container}`}>
      <div 
        className="p-4 md:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
        onClick={onTogglePhase}
      >
        <div className="flex items-center gap-4 flex-1">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold border text-lg relative ${styles.iconBox}`}>
                {phase.id}
                <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-900 rounded-full p-0.5 border border-inherit">
                  <StatusIcon className="w-3 h-3" />
                </div>
            </div>
            
            <div>
                <h2 className={`text-lg font-bold flex items-center gap-2 ${styles.title}`}>
                    {phase.title}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{phase.objective}</p>
            </div>
        </div>

        <div className="flex items-center gap-6 min-w-[200px] justify-between md:justify-end">
            <div className="flex-1 max-w-[120px]">
                <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Progression</span>
                    <span className={`font-medium ${isAllDone ? 'text-green-600 dark:text-green-400' : 'text-slate-700 dark:text-slate-300'}`}>{progress}%</span>
                </div>
                <ProgressBar current={completedCount} total={totalTasks} colorClass={styles.progress} />
            </div>
            {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 md:p-6 pt-0 border-t border-gray-100 dark:border-slate-700/50 space-y-3 bg-gray-50/50 dark:bg-slate-900/20">
            <div className="h-4"></div>
            {tasks.map(task => (
                <TaskRow 
                  key={task.id} 
                  task={task} 
                  onToggle={onToggleTask} 
                  onSelect={onSelectTask}
                  isBackendMode={isBackendMode} 
                />
            ))}
            {tasks.length === 0 && (
              <div className="text-center py-6 text-slate-500 italic text-sm">
                 Toutes les tâches sont masquées ou terminées.
              </div>
            )}
        </div>
      )}
    </div>
  );
};