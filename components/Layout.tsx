
import React from 'react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  setView: (view: AppView) => void;
  t: (key: string) => string;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, t }) => {
  const navItems: { id: AppView; labelKey: string; icon: string }[] = [
    { id: 'home', labelKey: 'home', icon: '🏠' },
    { id: 'transactions', labelKey: 'all', icon: '📝' },
    { id: 'report', labelKey: 'reports', icon: '📊' },
    { id: 'budget', labelKey: 'budget', icon: '🎯' },
    { id: 'settings', labelKey: 'settings', icon: '⚙️' },
  ];

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-800 shadow-sm px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold text-emerald-600 dark:text-emerald-400">Dainik Ay Bay</h1>
        <div className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium dark:bg-emerald-900 dark:text-emerald-300">
           Beta
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Floating Add Button */}
      {currentView !== 'add' && (
        <button
          onClick={() => setView('add')}
          className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg flex items-center justify-center text-3xl transition-transform active:scale-95 z-50"
        >
          +
        </button>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 flex justify-around items-center py-2 px-1 z-40">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center p-2 rounded-xl transition-colors ${
              currentView === item.id 
                ? 'text-emerald-600 dark:text-emerald-400' 
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-[10px] mt-1 font-medium">{t(item.labelKey)}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
