import React, { useState, useEffect } from 'react';
import { X, FileText, Monitor, Database, StickyNote, Save, History, Circle, CheckCircle2 } from 'lucide-react';
import { Task } from '../types';
import { Badge } from './Badge';

interface TaskDetailsModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onToggle: (id: string) => void;
  onSaveNotes: (id: string, notes: string) => void;
  isBackendMode: boolean;
}

export const TaskDetailsModal = ({ 
  task, 
  isOpen, 
  onClose, 
  onToggle, 
  onSaveNotes,
  isBackendMode
}: TaskDetailsModalProps) => {
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setNotes(task.notes || '');
    }
  }, [task]);

  if (!isOpen || !task) return null;

  const handleSave = () => {
    setIsSaving(true);
    onSaveNotes(task.id, notes);
    setTimeout(() => setIsSaving(false), 500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50">
          <div className="flex gap-4">
            <div className="mt-1">
               <Badge type={task.type} />
            </div>
            <div>
              <div className="flex items-center gap-2 text-slate-400 text-xs font-mono mb-1">
                <span>Task ID: {task.id}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                {task.title}
              </h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 text-slate-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 space-y-8">
          
          {/* Main Details */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-500" />
              Détails
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              {task.details}
            </p>
          </div>

          {/* Dependency Info */}
          {task.backendDep !== '-' && (
            <div className={`p-4 rounded-xl border ${isBackendMode ? 'bg-indigo-50 border-indigo-100 dark:bg-indigo-900/10 dark:border-indigo-800' : 'bg-orange-50 border-orange-100 dark:bg-orange-900/10 dark:border-orange-800'}`}>
              <h3 className={`text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-2 ${isBackendMode ? 'text-indigo-700 dark:text-indigo-400' : 'text-orange-700 dark:text-orange-400'}`}>
                {isBackendMode ? <Monitor className="w-3 h-3" /> : <Database className="w-3 h-3" />}
                {isBackendMode ? 'Synchronisation Frontend' : 'Dépendance Backend'}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                {task.backendDep}
              </p>
            </div>
          )}

          {/* Notes Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <StickyNote className="w-4 h-4 text-amber-500" />
                Notes Personnelles
              </h3>
              <button 
                onClick={handleSave}
                className={`text-xs flex items-center gap-1 px-2 py-1 rounded transition-colors ${isSaving ? 'text-green-600 bg-green-50 dark:bg-green-900/20' : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'}`}
              >
                <Save className="w-3 h-3" />
                {isSaving ? 'Enregistré' : 'Enregistrer'}
              </button>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ajoutez vos notes, snippets de code ou idées ici..."
              className="w-full h-32 p-4 rounded-xl bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* History Section */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <History className="w-4 h-4 text-slate-500" />
              Historique
            </h3>
            <div className="space-y-3">
              {task.history && task.history.length > 0 ? (
                [...task.history].reverse().map((h, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${h.action === 'completed' ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
                    <div className="flex flex-col">
                      <span className={`font-medium ${h.action === 'completed' ? 'text-slate-700 dark:text-slate-200' : 'text-slate-500'}`}>
                        {h.action === 'completed' ? 'Marqué comme terminé' : 'Marqué comme incomplet'}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(h.date).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">Aucune activité récente.</p>
              )}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 flex justify-end">
           <button 
             onClick={() => onToggle(task.id)}
             className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all transform active:scale-95 ${
               task.isCompleted 
                 ? 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-500' 
                 : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20'
             }`}
           >
             {task.isCompleted ? (
               <>
                 <Circle className="w-5 h-5" />
                 Rouvrir la tâche
               </>
             ) : (
               <>
                 <CheckCircle2 className="w-5 h-5" />
                 Terminer la tâche
               </>
             )}
           </button>
        </div>

      </div>
    </div>
  );
};