
import React, { useState, useMemo } from 'react';
import { AppState, Transaction } from '../types';
import { CATEGORIES } from '../constants';

interface TransactionListProps {
  state: AppState;
  t: (key: string) => string;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ state, t, onEdit, onDelete }) => {
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [search, setSearch] = useState('');

  const filteredTransactions = useMemo(() => {
    return state.transactions.filter(tx => {
      const typeMatch = filterType === 'all' || tx.type === filterType;
      const searchMatch = tx.note.toLowerCase().includes(search.toLowerCase()) || 
                          tx.category.toLowerCase().includes(search.toLowerCase());
      return typeMatch && searchMatch;
    });
  }, [state.transactions, filterType, search]);

  const getCategoryIcon = (category: string, type: 'income' | 'expense') => {
    const cat = CATEGORIES[type].find(c => c.id === category);
    return cat ? cat.icon : '✨';
  };

  const getCategoryName = (category: string, type: 'income' | 'expense') => {
    const cat = CATEGORIES[type].find(c => c.id === category);
    return cat ? (state.language === 'bn' ? cat.bn : cat.en) : category;
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">{t('recent_transactions')}</h2>

      {/* Filter Bar */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {(['all', 'income', 'expense'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
              filterType === type 
                ? 'bg-emerald-500 text-white shadow-md' 
                : 'bg-white dark:bg-slate-800 text-gray-500'
            }`}
          >
            {t(type)}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input 
          type="text"
          placeholder="সার্চ করুন..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white dark:bg-slate-800 p-4 pl-12 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
        <span className="absolute left-4 top-4 text-xl">🔍</span>
      </div>

      {/* Transaction List */}
      <div className="space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-20 text-gray-400">{t('no_transactions')}</div>
        ) : (
          filteredTransactions.map((tx) => (
            <div 
              key={tx.id} 
              className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-50 dark:border-slate-700 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                  tx.type === 'income' ? 'bg-emerald-100' : 'bg-red-100'
                }`}>
                  {getCategoryIcon(tx.category, tx.type)}
                </div>
                <div onClick={() => onEdit(tx)} className="cursor-pointer">
                  <h4 className="font-bold text-slate-800 dark:text-white">{getCategoryName(tx.category, tx.type)}</h4>
                  <p className="text-[10px] text-gray-400">{tx.date} • {tx.note || 'No note'}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className={`font-bold text-lg ${tx.type === 'income' ? 'text-emerald-600' : 'text-red-500'}`}>
                  {tx.type === 'income' ? '+' : '-'}{tx.amount}
                </p>
                <div className="flex gap-2">
                  <button onClick={() => onEdit(tx)} className="text-[10px] text-blue-500 uppercase font-bold tracking-widest">{t('edit')}</button>
                  <button onClick={() => onDelete(tx.id)} className="text-[10px] text-red-400 uppercase font-bold tracking-widest">{t('delete')}</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TransactionList;
