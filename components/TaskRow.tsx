import React from 'react';
import { CheckCircle2, Circle, StickyNote, Monitor, Database } from 'lucide-react';
import { Task } from '../types';
import { Badge } from './Badge';

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
  onSelect: (task: Task) => void;
  isBackendMode: boolean;
}

export const TaskRow = ({ 
  task, 
  onToggle, 
  onSelect,
  isBackendMode 
}: TaskRowProps) => {
  return (
    <div 
      onClick={() => onSelect(task)}
      className={`group flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-lg border transition-all duration-200 cursor-pointer relative
      ${task.isCompleted 
        ? 'bg-gray-50 dark:bg-slate-900/30 border-gray-200 dark:border-slate-800 opacity-60' 
        : 'bg-white dark:bg-slate-800/40 border-gray-200 dark:border-slate-700/50 hover:bg-gray-50 dark:hover:bg-slate-800 hover:border-gray-300 dark:hover:border-slate-600 shadow-sm hover:shadow-md'}`}
    >
      <div className="flex items-center gap-3 flex-1">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
          className={`flex-shrink-0 transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 ${task.isCompleted ? 'text-emerald-500 dark:text-emerald-500' : 'text-gray-300 dark:text-slate-600 hover:text-emerald-500 dark:hover:text-emerald-400'}`}
        >
          {task.isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
        </button>
        
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-slate-400 dark:text-slate-500">{task.id}</span>
            <h4 className={`text-sm font-semibold truncate ${task.isCompleted ? 'text-slate-400 dark:text-slate-500 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
              {task.title}
            </h4>
            <div className="hidden sm:block">
               <Badge type={task.type} />
            </div>
            {task.notes && (
              <StickyNote className="w-3 h-3 text-amber-500 ml-1" />
            )}
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-1 group-hover:line-clamp-none transition-all">
            {task.details}
          </p>
          <div className="sm:hidden mt-2 flex items-center gap-2">
             <Badge type={task.type} />
          </div>
        </div>
      </div>

      <div className="flex items-center md:justify-end gap-4 pl-9 md:pl-0 md:w-64">
        {task.backendDep !== '-' && (
           <div className={`flex items-center gap-2 px-3 py-1.5 rounded bg-gray-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 w-full md:w-auto ${isBackendMode ? 'dark:border-indigo-500/30 dark:bg-indigo-900/10 border-indigo-100 bg-indigo-50' : ''}`}>
             {isBackendMode ? (
                <Monitor className="w-3 h-3 text-indigo-500 dark:text-indigo-400 flex-shrink-0" />
             ) : (
                <Database className="w-3 h-3 text-orange-500 dark:text-orange-400 flex-shrink-0" />
             )}
             <div className="flex flex-col overflow-hidden">
                <span className="text-[10px] text-slate-500 dark:text-slate-500 uppercase font-bold leading-none mb-0.5">
                  {isBackendMode ? 'Frontend Sync' : 'Backend Dep'}
                </span>
                <span className="text-xs text-slate-700 dark:text-slate-300 truncate" title={`${isBackendMode ? 'Synced with' : 'Depends on'}: ${task.backendDep}`}>
                  {task.backendDep}
                </span>
             </div>
           </div>
        )}
      </div>
      
      {/* Hint text on hover */}
      <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-slate-400 pointer-events-none hidden md:block">
        Click to view details
      </div>
    </div>
  );
};