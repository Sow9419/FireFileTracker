import React, { useState, useRef } from 'react';
import { Globe, Component, Layers, ArrowUpDown, GripVertical, ChevronDown } from 'lucide-react';
import { SPEC_ROUTES, SPEC_UI_COMPONENTS, SPEC_PAGES, SpecPage } from '../data-specification';

export const SpecView = () => {
  const [activeTab, setActiveTab] = useState<'routes' | 'ui' | 'pages'>('routes');
  const [pages, setPages] = useState<SpecPage[]>(SPEC_PAGES);
  const [openPages, setOpenPages] = useState<string[]>([]);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, position: number) => {
    dragItem.current = position;
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, position: number) => {
    dragOverItem.current = position;
    e.preventDefault();
  };

  const handleDragEnd = () => {
    if (dragItem.current !== null && dragOverItem.current !== null) {
      const copyListItems = [...pages];
      const dragItemContent = copyListItems[dragItem.current];
      copyListItems.splice(dragItem.current, 1);
      copyListItems.splice(dragOverItem.current, 0, dragItemContent);
      dragItem.current = null;
      dragOverItem.current = null;
      setPages(copyListItems);
    }
  };

  const togglePage = (id: string) => {
    setOpenPages(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-white dark:bg-slate-800/50 p-1 rounded-xl border border-gray-200 dark:border-slate-700/50 w-fit">
        {[
          { id: 'routes', label: 'Routing & Pages', icon: Globe },
          { id: 'ui', label: 'Design System', icon: Component },
          { id: 'pages', label: 'Structure Détaillée', icon: Layers },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id 
                ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700/50 hover:text-slate-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content: Routes Table */}
      {activeTab === 'routes' && (
        <div className="rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-slate-800/50 border-b border-gray-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">Nom de la Route</th>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Chemin Dossier</th>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Layout</th>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Description</th>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white text-right">Groupe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {SPEC_ROUTES.map((route) => (
                  <tr key={route.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors group">
                    <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-200">
                      {route.name}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {route.path}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/20">
                        {route.layout}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                      {route.description}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`text-xs font-medium px-2 py-1 rounded border ${
                        route.group === 'App (Protégé)' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
                        : route.group === 'Landing / Auth'
                        ? 'bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20'
                        : 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20'
                      }`}>
                        {route.group}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Content: UI System Cards */}
      {activeTab === 'ui' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPEC_UI_COMPONENTS.map((comp, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 dark:bg-cyan-900/20 flex items-center justify-center mb-4 text-cyan-600 dark:text-cyan-400">
                <comp.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">{comp.category}</h3>
              <ul className="space-y-2">
                {comp.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content: Draggable Pages List */}
      {activeTab === 'pages' && (
        <div className="space-y-4">
          <div className="bg-cyan-50 dark:bg-cyan-900/10 border border-cyan-200 dark:border-cyan-800/30 p-4 rounded-lg flex items-center gap-3 text-sm text-cyan-800 dark:text-cyan-200 mb-6">
            <ArrowUpDown className="w-4 h-4" />
            <span>Astuce : Vous pouvez réorganiser les modules ci-dessous par glisser-déposer pour ajuster la priorité.</span>
          </div>

          <div className="space-y-3">
            {pages.map((page, index) => (
              <div 
                key={page.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnter={(e) => handleDragEnter(e, index)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => e.preventDefault()}
                className="group bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition-all hover:border-cyan-300 dark:hover:border-cyan-700/50"
              >
                {/* Draggable Header */}
                <div 
                  className="p-4 flex items-center gap-4 cursor-pointer select-none hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  onClick={() => togglePage(page.id)}
                >
                  <div className="cursor-grab active:cursor-grabbing p-2 text-slate-300 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                    <GripVertical className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-slate-900 dark:text-white">{page.title}</h3>
                      <code className="px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:block">
                        {page.path}
                      </code>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{page.description}</p>
                  </div>

                  <div className={`transform transition-transform duration-300 ${openPages.includes(page.id) ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  </div>
                </div>

                {/* Dropdown Content */}
                {openPages.includes(page.id) && (
                  <div className="border-t border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/30 p-4 pl-16 animate-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {page.details.map((detail, idx) => (
                        <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700/50">
                          <div className="flex items-center justify-between mb-2">
                             <span className="font-semibold text-sm text-cyan-700 dark:text-cyan-400">{detail.componentName}</span>
                             <span className="text-xs text-slate-400 italic">{detail.function}</span>
                          </div>
                          <ul className="space-y-1.5">
                            {detail.details.map((d, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600 flex-shrink-0"></span>
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};