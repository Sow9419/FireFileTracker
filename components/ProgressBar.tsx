import React from 'react';

export const ProgressBar = ({ current, total, colorClass }: { current: number; total: number; colorClass: string }) => {
  const percent = total === 0 ? 0 : Math.round((current / total) * 100);
  return (
    <div className="w-full h-2 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden">
      <div 
        className={`h-full ${colorClass} transition-all duration-500 ease-out`} 
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};