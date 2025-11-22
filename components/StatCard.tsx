import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtext: string;
  icon: any;
  colorClass: string;
  bgClass: string;
}

export const StatCard = ({ title, value, subtext, icon: Icon, colorClass, bgClass }: StatCardProps) => (
  <div className="bg-white dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700/50 p-4 rounded-xl flex items-start justify-between hover:border-gray-300 dark:hover:border-slate-600 transition-colors shadow-sm">
    <div>
      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{subtext}</p>
    </div>
    <div className={`p-2 rounded-lg ${bgClass}`}>
      <Icon className={`w-5 h-5 ${colorClass}`} />
    </div>
  </div>
);