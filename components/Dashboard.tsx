
import React, { useMemo } from 'react';
import { AppState, Transaction } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { CATEGORIES } from '../constants';

interface DashboardProps {
  state: AppState;
  t: (key: string) => string;
  onViewAll: () => void;
  onEdit: (tx: Transaction) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, t, onViewAll, onEdit }) => {
  const { transactions, currency } = state;
  const today = new Date().toISOString().split('T')[0];
  const currentMonth = today.substring(0, 7);

  // --- Calculations ---
  const totals = useMemo(() => {
    let balance = 0;
    let incomeToday = 0;
    let expenseToday = 0;
    let incomeMonth = 0;
    let expenseMonth = 0;

    transactions.forEach(tx => {
      const amt = Number(tx.amount);
      if (tx.type === 'income') {
        balance += amt;
        if (tx.date === today) incomeToday += amt;
        if (tx.date.startsWith(currentMonth)) incomeMonth += amt;
      } else {
        balance -= amt;
        if (tx.date === today) expenseToday += amt;
        if (tx.date.startsWith(currentMonth)) expenseMonth += amt;
      }
    });

    return { balance, incomeToday, expenseToday, incomeMonth, expenseMonth };
  }, [transactions, today, currentMonth]);

  const recentTransactions = transactions.slice(0, 5);

  const chartData = useMemo(() => {
    const data = [
      { name: t('income'), value: totals.incomeMonth, color: '#10b981' },
      { name: t('expense'), value: totals.expenseMonth, color: '#ef4444' }
    ];
    return data.filter(d => d.value > 0);
  }, [totals, t]);

  const getCategoryIcon = (category: string, type: 'income' | 'expense') => {
    const cat = CATEGORIES[type].find(c => c.id === category);
    return cat ? cat.icon : '✨';
  };

  const getCategoryName = (category: string, type: 'income' | 'expense') => {
    const cat = CATEGORIES[type].find(c => c.id === category);
    return cat ? (state.language === 'bn' ? cat.bn : cat.en) : category;
  };

  return (
    <div className="space-y-6">
      {/* Total Balance Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-xl">
        <p className="text-emerald-100 text-sm font-medium">{t('total_balance')}</p>
        <h2 className="text-4xl font-bold mt-1">
          {currency} {totals.balance.toLocaleString()}
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-emerald-400 pt-4">
          <div>
            <p className="text-xs text-emerald-100 uppercase tracking-wider">{t('income')}</p>
            <p className="text-lg font-bold">+{totals.incomeToday}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-emerald-100 uppercase tracking-wider">{t('expense')}</p>
            <p className="text-lg font-bold">-{totals.expenseToday}</p>
          </div>
        </div>
      </div>

      {/* Monthly Summary & Chart */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 shadow-sm border border-gray-100 dark:border-slate-700">
        <h3 className="font-bold text-lg mb-4">{t('monthly_summary')}</h3>
        <div className="flex items-center">
          <div className="w-1/2 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={50}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-1/2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase">{t('income')}</p>
                <p className="text-sm font-bold">{currency} {totals.incomeMonth}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase">{t('expense')}</p>
                <p className="text-sm font-bold">{currency} {totals.expenseMonth}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">{t('recent_transactions')}</h3>
          <button onClick={onViewAll} className="text-emerald-500 text-sm font-medium">
            {t('view_all')}
          </button>
        </div>
        
        <div className="space-y-3">
          {recentTransactions.length === 0 ? (
            <div className="text-center py-8 text-gray-400 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-gray-200 dark:border-slate-700">
               {t('no_transactions')}
            </div>
          ) : (
            recentTransactions.map((tx) => (
              <div 
                key={tx.id} 
                onClick={() => onEdit(tx)}
                className="bg-white dark:bg-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-50 dark:border-slate-700 active:scale-95 transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                    tx.type === 'income' ? 'bg-emerald-100' : 'bg-red-100'
                  }`}>
                    {getCategoryIcon(tx.category, tx.type)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white leading-none">
                      {getCategoryName(tx.category, tx.type)}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tight">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-lg ${tx.type === 'income' ? 'text-emerald-600' : 'text-red-500'}`}>
                    {tx.type === 'income' ? '+' : '-'}{tx.amount}
                  </p>
                  {tx.note && <p className="text-[10px] text-gray-400 truncate max-w-[80px]">{tx.note}</p>}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
