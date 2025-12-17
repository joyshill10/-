
import React from 'react';
import { AppState, Language, Theme } from '../types';

interface SettingsProps {
  state: AppState;
  t: (key: string) => string;
  onReset: () => void;
  onChangeLang: (lang: Language) => void;
  onChangeTheme: (theme: Theme) => void;
  onChangeCurrency: (curr: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ state, t, onReset, onChangeLang, onChangeTheme, onChangeCurrency }) => {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">{t('settings')}</h2>

      <div className="space-y-4">
        {/* Language Selection */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm">
          <label className="block text-xs text-gray-400 uppercase font-bold mb-4">{t('language')}</label>
          <div className="flex gap-2">
            <button 
              onClick={() => onChangeLang('bn')}
              className={`flex-1 py-3 rounded-2xl font-bold ${state.language === 'bn' ? 'bg-emerald-500 text-white' : 'bg-gray-50 dark:bg-slate-700 text-gray-500'}`}
            >
              বাংলা
            </button>
            <button 
              onClick={() => onChangeLang('en')}
              className={`flex-1 py-3 rounded-2xl font-bold ${state.language === 'en' ? 'bg-emerald-500 text-white' : 'bg-gray-50 dark:bg-slate-700 text-gray-500'}`}
            >
              English
            </button>
          </div>
        </div>

        {/* Theme Selection */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm">
          <label className="block text-xs text-gray-400 uppercase font-bold mb-4">{t('theme')}</label>
          <div className="flex gap-2">
            <button 
              onClick={() => onChangeTheme('light')}
              className={`flex-1 py-3 rounded-2xl font-bold ${state.theme === 'light' ? 'bg-emerald-500 text-white' : 'bg-gray-50 dark:bg-slate-700 text-gray-500'}`}
            >
              ☀️ {t('light_mode')}
            </button>
            <button 
              onClick={() => onChangeTheme('dark')}
              className={`flex-1 py-3 rounded-2xl font-bold ${state.theme === 'dark' ? 'bg-emerald-500 text-white' : 'bg-gray-50 dark:bg-slate-700 text-gray-500'}`}
            >
              🌙 {t('dark_mode')}
            </button>
          </div>
        </div>

        {/* Currency Selection */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl shadow-sm">
          <label className="block text-xs text-gray-400 uppercase font-bold mb-4">{t('currency')}</label>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['৳', '$', '€', '₹', '£'].map(curr => (
              <button 
                key={curr}
                onClick={() => onChangeCurrency(curr)}
                className={`min-w-[50px] py-3 rounded-xl font-bold ${state.currency === curr ? 'bg-emerald-500 text-white' : 'bg-gray-50 dark:bg-slate-700 text-gray-500'}`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* Dangerous Actions */}
        <div className="pt-10">
          <button 
            onClick={onReset}
            className="w-full bg-red-100 dark:bg-red-900/20 text-red-500 font-bold py-4 rounded-3xl transition-transform active:scale-95"
          >
            ⚠️ {t('reset_data')}
          </button>
        </div>
      </div>

      <div className="text-center text-gray-400 text-xs py-10">
        <p>Dainik Ay Bay v1.0.0</p>
        <p className="mt-1">Handcrafted with ❤️ for Bangladesh</p>
      </div>
    </div>
  );
};

export default Settings;
