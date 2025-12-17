
import React, { useState, useMemo } from 'react';
import { AppState, Budget } from '../types';
import { CATEGORIES } from '../constants';

interface BudgetManagerProps {
  state: AppState;
  t: (key: string) => string;
  onUpsertBudget: (budget: Budget) => void;
}

const BudgetManager: React.FC<BudgetManagerProps> = ({ state, t, onUpsertBudget }) => {
  const currentMonth = new Date().toISOString().substring(0, 7);
  const [selectedCat, setSelectedCat] = useState('');
  const [limit, setLimit] = useState('');

  const expenseByCategory = useMemo(() => {
    const summary: Record<string, number> = {};
    state.transactions
      .filter(tx => tx.type === 'expense' && tx.date.startsWith(currentMonth))
      .forEach(tx => {
        summary[tx.category] = (summary[tx.category] || 0) + tx.amount;
      });
    return summary;
  }, [state.transactions, currentMonth]);

  const handleSave = () => {
    if (!selectedCat || !limit) return;
    onUpsertBudget({
      category: selectedCat,
      limit: Number(limit),
      month: currentMonth
    });
    setLimit('');
    setSelectedCat('');
  };

  const getCatName = (id: string) => {
    const cat = CATEGORIES.expense.find(c => c.id === id);
    return cat ? (state.language === 'bn' ? cat.bn : cat.en) : id;
  };

  const activeBudgets = state.budgets.filter(b => b.month === currentMonth);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{t('budget')}</h2>

      {/* Set Budget Form */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-emerald-100 dark:border-emerald-900/30">
        <h3 className="font-bold mb-4">{t('set_budget')}</h3>
        <div className="space-y-4">
          <select 
            value={selectedCat} 
            onChange={(e) => setSelectedCat(e.target.value)}
            className="w-full p-3 bg-gray-50 dark:bg-slate-700 rounded-xl focus:outline-none"
          >
            <option value="">{t('category')}</option>
            {CATEGORIES.expense.map(cat => (
              <option key={cat.id} value={cat.id}>
                {state.language === 'bn' ? cat.bn : cat.en}
              </option>
            ))}
          </select>
          <input 
            type="number" 
            placeholder={t('limit')}
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            className="w-full p-3 bg-gray-50 dark:bg-slate-700 rounded-xl focus:outline-none"
          />
          <button 
            onClick={handleSave}
            className="w-full bg-emerald-500 text-white font-bold py-3 rounded-xl shadow-md active:scale-95 transition-transform"
          >
            {t('save')}
          </button>
        </div>
      </div>

      {/* Budget Status */}
      <div className="space-y-4">
        {activeBudgets.length === 0 ? (
          <div className="text-center py-10 text-gray-400">কোন বাজেট সেট করা নেই</div>
        ) : (
          activeBudgets.map(budget => {
            const spent = expenseByCategory[budget.category] || 0;
            const percentage = Math.min((spent / budget.limit) * 100, 100);
            const isWarning = percentage >= 80 && percentage < 100;
            const isCritical = percentage >= 100;

            return (
              <div key={budget.category} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold">{getCatName(budget.category)}</h4>
                  <span className="text-xs font-bold text-gray-400">{percentage.toFixed(0)}%</span>
                </div>
                
                <div className="w-full bg-gray-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden mb-3">
                  <div 
                    className={`h-full transition-all duration-500 ${isCritical ? 'bg-red-500' : isWarning ? 'bg-orange-500' : 'bg-emerald-500'}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-[11px] font-medium uppercase tracking-wider">
                  <div className="text-gray-400">
                    {t('spent')}: <span className="text-slate-800 dark:text-white">{spent}</span>
                  </div>
                  <div className="text-gray-400">
                    {t('limit')}: <span className="text-slate-800 dark:text-white">{budget.limit}</span>
                  </div>
                </div>

                {isWarning && <p className="text-[10px] text-orange-500 font-bold mt-2">{t('warning_80')}</p>}
                {isCritical && <p className="text-[10px] text-red-500 font-bold mt-2">{t('warning_100')}</p>}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default BudgetManager;
