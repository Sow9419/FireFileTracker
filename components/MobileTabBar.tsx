import React from 'react';
import { Monitor, Server, BookOpen } from 'lucide-react';

interface MobileTabBarProps {
  activeRoadmap: 'frontend' | 'backend' | 'specs';
  setActiveRoadmap: (v: 'frontend' | 'backend' | 'specs') => void;
}

export const MobileTabBar = ({ activeRoadmap, setActiveRoadmap }: MobileTabBarProps) => (
  <div className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 z-50 flex items-start justify-around pt-3 px-2 pb-safe transition-colors duration-300 shadow-[0_-5px_10px_rgba(0,0,0,0.02)]">
    <button 
      onClick={() => setActiveRoadmap('frontend')}
      className={`flex flex-col items-center gap-1 p-2 rounded-xl w-full transition-colors ${activeRoadmap === 'frontend' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/10' : 'text-slate-400 dark:text-slate-500'}`}
    >
      <Monitor className="w-6 h-6" />
      <span className="text-xs font-medium">Frontend</span>
    </button>
    <div className="w-2"></div>
    <button 
      onClick={() => setActiveRoadmap('backend')}
      className={`flex flex-col items-center gap-1 p-2 rounded-xl w-full transition-colors ${activeRoadmap === 'backend' ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/10' : 'text-slate-400 dark:text-slate-500'}`}
    >
      <Server className="w-6 h-6" />
      <span className="text-xs font-medium">Backend</span>
    </button>
    <div className="w-2"></div>
    <button 
      onClick={() => setActiveRoadmap('specs')}
      className={`flex flex-col items-center gap-1 p-2 rounded-xl w-full transition-colors ${activeRoadmap === 'specs' ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-900/10' : 'text-slate-400 dark:text-slate-500'}`}
    >
      <BookOpen className="w-6 h-6" />
      <span className="text-xs font-medium">Specs</span>
    </button>
  </div>
);