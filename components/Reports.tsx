
import React, { useMemo } from 'react';
import { AppState } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CATEGORIES } from '../constants';

interface ReportsProps {
  state: AppState;
  t: (key: string) => string;
}

const Reports: React.FC<ReportsProps> = ({ state, t }) => {
  const currentMonth = new Date().toISOString().substring(0, 7);
  
  const monthlyData = useMemo(() => {
    const summary: Record<string, { income: number; expense: number }> = {};
    state.transactions.forEach(tx => {
      const month = tx.date.substring(0, 7);
      if (!summary[month]) summary[month] = { income: 0, expense: 0 };
      if (tx.type === 'income') summary[month].income += tx.amount;
      else summary[month].expense += tx.amount;
    });

    return Object.entries(summary)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(-6);
  }, [state.transactions]);

  const categoryData = useMemo(() => {
    const catSummary: Record<string, number> = {};
    state.transactions
      .filter(tx => tx.type === 'expense' && tx.date.startsWith(currentMonth))
      .forEach(tx => {
        catSummary[tx.category] = (catSummary[tx.category] || 0) + tx.amount;
      });

    return Object.entries(catSummary).map(([catId, value]) => {
      const cat = CATEGORIES.expense.find(c => c.id === catId);
      return {
        name: cat ? (state.language === 'bn' ? cat.bn : cat.en) : catId,
        value
      };
    });
  }, [state.transactions, currentMonth, state.language]);

  const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#71717a'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{t('reports')}</h2>

      {/* Comparison Chart */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700">
        <h3 className="font-bold mb-6">{t('monthly_report')}</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <XAxis dataKey="name" fontSize={10} tick={{fill: '#94a3b8'}} />
              <YAxis fontSize={10} tick={{fill: '#94a3b8'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{fill: 'transparent'}}
              />
              <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} name={t('income')} />
              <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} name={t('expense')} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Expenses Pie Chart */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700">
        <h3 className="font-bold mb-6">{t('expense')} - {t('category')}</h3>
        {categoryData.length > 0 ? (
          <div className="flex flex-col items-center">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full mt-4">
              {categoryData.map((item, idx) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                  <span className="text-xs font-medium text-gray-500 truncate">{item.name}</span>
                  <span className="text-xs font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-10 text-gray-400">{t('no_transactions')}</div>
        )}
      </div>
    </div>
  );
};

export default Reports;
