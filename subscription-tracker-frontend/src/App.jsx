import React, { useState, useEffect } from 'react';
import { FaSun, FaMoon, FaCreditCard } from 'react-icons/fa';
import Dashboard from './components/Dashboard';

const CURRENCIES = {
  INR: { symbol: '₹', rate: 1 },
  USD: { symbol: '$', rate: 0.012 },
  EUR: { symbol: '€', rate: 0.011 },
  GBP: { symbol: '£', rate: 0.0094 }
};

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme !== null ? savedTheme === 'dark' : true;
  });
  
  const [currency, setCurrency] = useState('INR');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-500 font-sans">
      <header className="px-4 md:px-8 py-4 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border-b border-white/20 dark:border-slate-800/50 sticky top-0 z-50 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <FaCreditCard className="text-white text-xl" />
           </div>
           <h1 className="text-xl md:text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-500 dark:from-violet-400 dark:to-indigo-400">
             SubTrack
           </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            value={currency} 
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-white/50 dark:bg-slate-800/50 border border-indigo-100 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 backdrop-blur-sm cursor-pointer shadow-sm text-slate-700 dark:text-slate-200"
          >
            {Object.keys(CURRENCIES).map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <button 
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl bg-white/50 dark:bg-slate-800/50 hover:bg-white/80 dark:hover:bg-slate-700/80 border border-indigo-100 dark:border-slate-700 transition-all font-medium flex items-center shadow-sm backdrop-blur-sm"
            title="Toggle Theme"
          >
            {darkMode ? <FaSun className="text-amber-400 text-lg" /> : <FaMoon className="text-indigo-500 text-lg" />}
          </button>
        </div>
      </header>
      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        <Dashboard currencyData={CURRENCIES[currency]} />
      </main>
    </div>
  );
}

export default App;
