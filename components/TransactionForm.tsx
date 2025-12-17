
import React, { useState, useEffect } from 'react';
import { Transaction, AppState, TransactionType } from '../types';
import { CATEGORIES } from '../constants';

interface TransactionFormProps {
  state: AppState;
  t: (key: string) => string;
  onSubmit: (tx: Transaction) => void;
  initialData?: Transaction | null;
  onCancel: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ state, t, onSubmit, initialData, onCancel }) => {
  const [type, setType] = useState<TransactionType>(initialData?.type || 'expense');
  const [amount, setAmount] = useState<string>(initialData?.amount.toString() || '');
  const [category, setCategory] = useState<string>(initialData?.category || '');
  const [date, setDate] = useState<string>(initialData?.date || new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>(initialData?.note || '');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (initialData) {
      setType(initialData.type);
      setAmount(initialData.amount.toString());
      setCategory(initialData.category);
      setDate(initialData.date);
      setNote(initialData.note);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    if (!category) {
      setError('Please select a category');
      return;
    }

    const tx: Transaction = {
      id: initialData?.id || Date.now().toString(),
      type,
      amount: Number(amount),
      category,
      note,
      date,
      time: new Date().toLocaleTimeString(),
    };

    onSubmit(tx);
  };

  const currentCategories = type === 'income' ? CATEGORIES.income : CATEGORIES.expense;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{initialData ? t('edit') : t('add_transaction')}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 p-2">✕</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type Toggle */}
        <div className="flex bg-gray-200 dark:bg-slate-700 p-1 rounded-2xl relative">
          <button
            type="button"
            onClick={() => { setType('expense'); if(!initialData) setCategory(''); }}
            className={`flex-1 py-3 text-center rounded-xl font-bold transition-all z-10 ${
              type === 'expense' ? 'bg-white dark:bg-slate-600 shadow-md text-red-500' : 'text-gray-500'
            }`}
          >
            {t('expense')}
          </button>
          <button
            type="button"
            onClick={() => { setType('income'); if(!initialData) setCategory(''); }}
            className={`flex-1 py-3 text-center rounded-xl font-bold transition-all z-10 ${
              type === 'income' ? 'bg-white dark:bg-slate-600 shadow-md text-emerald-500' : 'text-gray-500'
            }`}
          >
            {t('income')}
          </button>
        </div>

        {/* Amount Input */}
        <div className="text-center">
          <label className="block text-gray-500 text-sm mb-2 uppercase tracking-wide font-medium">{t('amount')}</label>
          <div className="flex items-center justify-center gap-2">
            <span className="text-4xl font-bold text-emerald-500">{state.currency}</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full text-5xl font-bold text-center bg-transparent focus:outline-none border-b-2 border-transparent focus:border-emerald-400 transition-colors"
              placeholder="0"
              autoFocus
            />
          </div>
        </div>

        {/* Category Picker */}
        <div>
          <label className="block text-sm font-medium mb-3">{t('category')}</label>
          <div className="grid grid-cols-4 gap-3">
            {currentCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${
                  category === cat.id 
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30' 
                    : 'border-transparent bg-white dark:bg-slate-800'
                }`}
              >
                <span className="text-2xl mb-1">{cat.icon}</span>
                <span className="text-[10px] text-center font-medium leading-tight">
                  {state.language === 'bn' ? cat.bn : cat.en}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Date & Note */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
            <label className="block text-xs text-gray-400 mb-1 uppercase">{t('date')}</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent focus:outline-none font-medium"
            />
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
            <label className="block text-xs text-gray-400 mb-1 uppercase">{t('note')}</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-transparent focus:outline-none placeholder:text-gray-300"
              placeholder={t('note')}
            />
          </div>
        </div>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        {/* Action Button */}
        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-3xl shadow-lg transition-transform active:scale-95"
        >
          {t('save')}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
