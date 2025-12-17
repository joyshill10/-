
import React, { useState, useEffect, useMemo } from 'react';
import { AppState, AppView, Transaction, Budget, Language, Theme } from './types';
import { TRANSLATIONS } from './constants';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import TransactionForm from './components/TransactionForm';
import Reports from './components/Reports';
import BudgetManager from './components/BudgetManager';
import Settings from './components/Settings';
import Layout from './components/Layout';

const STORAGE_KEY = 'dainik_ay_bay_v1';

const App: React.FC = () => {
  // --- State Initialization ---
  const [state, setState] = useState<AppState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    return {
      transactions: [],
      budgets: [],
      language: 'bn',
      theme: 'light',
      currency: '৳',
      isLocked: false,
      pin: null,
    };
  });

  const [currentView, setCurrentView] = useState<AppView>('home');
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  // --- Translation Helper ---
  const t = useMemo(() => (key: string) => {
    return TRANSLATIONS[state.language][key] || key;
  }, [state.language]);

  // --- Actions ---
  const addTransaction = (tx: Transaction) => {
    setState(prev => ({
      ...prev,
      transactions: [tx, ...prev.transactions]
    }));
    setCurrentView('home');
  };

  const updateTransaction = (tx: Transaction) => {
    setState(prev => ({
      ...prev,
      transactions: prev.transactions.map(t => t.id === tx.id ? tx : t)
    }));
    setEditingTransaction(null);
    setCurrentView('transactions');
  };

  const deleteTransaction = (id: string) => {
    if (window.confirm(t('confirm_reset'))) {
      setState(prev => ({
        ...prev,
        transactions: prev.transactions.filter(t => t.id !== id)
      }));
    }
  };

  const upsertBudget = (budget: Budget) => {
    setState(prev => {
      const existing = prev.budgets.findIndex(b => b.category === budget.category && b.month === budget.month);
      const newBudgets = [...prev.budgets];
      if (existing > -1) {
        newBudgets[existing] = budget;
      } else {
        newBudgets.push(budget);
      }
      return { ...prev, budgets: newBudgets };
    });
  };

  const handleEdit = (tx: Transaction) => {
    setEditingTransaction(tx);
    setCurrentView('add');
  };

  const resetData = () => {
    if (window.confirm(t('confirm_reset'))) {
      setState({
        transactions: [],
        budgets: [],
        language: 'bn',
        theme: 'light',
        currency: '৳',
        isLocked: false,
        pin: null,
      });
      setCurrentView('home');
    }
  };

  const changeLanguage = (lang: Language) => setState(prev => ({ ...prev, language: lang }));
  const changeTheme = (theme: Theme) => setState(prev => ({ ...prev, theme: theme }));
  const changeCurrency = (curr: string) => setState(prev => ({ ...prev, currency: curr }));

  // --- View Router ---
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Dashboard 
                  state={state} 
                  t={t} 
                  onViewAll={() => setCurrentView('transactions')} 
                  onEdit={handleEdit}
                />;
      case 'transactions':
        return <TransactionList 
                  state={state} 
                  t={t} 
                  onEdit={handleEdit} 
                  onDelete={deleteTransaction} 
                />;
      case 'add':
        return <TransactionForm 
                  state={state} 
                  t={t} 
                  onSubmit={editingTransaction ? updateTransaction : addTransaction} 
                  initialData={editingTransaction}
                  onCancel={() => {
                    setEditingTransaction(null);
                    setCurrentView('home');
                  }}
                />;
      case 'report':
        return <Reports state={state} t={t} />;
      case 'budget':
        return <BudgetManager state={state} t={t} onUpsertBudget={upsertBudget} />;
      case 'settings':
        return <Settings 
                  state={state} 
                  t={t} 
                  onReset={resetData} 
                  onChangeLang={changeLanguage}
                  onChangeTheme={changeTheme}
                  onChangeCurrency={changeCurrency}
                />;
      default:
        return <Dashboard state={state} t={t} onViewAll={() => setCurrentView('transactions')} onEdit={handleEdit} />;
    }
  };

  return (
    <div className={`min-h-screen ${state.theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-gray-50 text-slate-900'}`}>
      <Layout currentView={currentView} setView={setCurrentView} t={t}>
        <div className="pb-24 pt-4 px-4 max-w-lg mx-auto">
          {renderView()}
        </div>
      </Layout>
    </div>
  );
};

export default App;
