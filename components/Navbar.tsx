import React from 'react';
import { Layers, Monitor, Server, BookOpen, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  activeRoadmap: 'frontend' | 'backend' | 'specs';
  setActiveRoadmap: (v: 'frontend' | 'backend' | 'specs') => void;
  theme: string;
  toggleTheme: () => void;
}

export const Navbar = ({ activeRoadmap, setActiveRoadmap, theme, toggleTheme }: NavbarProps) => (
  <nav className="fixed top-0 left-0 right-0 h-16 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 transition-colors duration-300">
    <div className="flex items-center gap-3">
      <div className={`p-1.5 rounded-lg transition-colors ${
        activeRoadmap === 'backend' ? 'bg-emerald-600' : 
        activeRoadmap === 'specs' ? 'bg-cyan-600' : 'bg-indigo-600'
      }`}>
        <Layers className="w-5 h-5 text-white" />
      </div>
      <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 hidden sm:block">
        FireFile Tracker
      </h1>
      <h1 className="text-lg font-bold text-slate-900 dark:text-white sm:hidden">
        FF Tracker
      </h1>
    </div>

    {/* Desktop Switcher */}
    <div className="hidden md:flex bg-gray-100 dark:bg-slate-800 p-1 rounded-lg border border-gray-200 dark:border-slate-700">
      <button 
        onClick={() => setActiveRoadmap('frontend')}
        className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeRoadmap === 'frontend' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
      >
        <Monitor className="w-4 h-4" />
        Frontend
      </button>
      <button 
        onClick={() => setActiveRoadmap('backend')}
        className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeRoadmap === 'backend' ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
      >
        <Server className="w-4 h-4" />
        Backend
      </button>
      <button 
        onClick={() => setActiveRoadmap('specs')}
        className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeRoadmap === 'specs' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
      >
        <BookOpen className="w-4 h-4" />
        Specs
      </button>
    </div>

    <button 
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
    >
      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  </nav>
);