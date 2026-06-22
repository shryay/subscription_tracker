import React, { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import Dashboard from './components/Dashboard';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme !== null ? savedTheme === 'dark' : true;
  });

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <header className="px-4 md:px-6 py-4 bg-white dark:bg-gray-800 shadow flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400 truncate mr-2">
          Subscription Tracker
        </h1>
        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium flex items-center gap-2 flex-shrink-0"
        >
          {darkMode ? <><FaSun className="text-yellow-500" /> <span className="hidden sm:inline">Light</span></> : <><FaMoon className="text-blue-500" /> <span className="hidden sm:inline">Dark</span></>}
        </button>
      </header>
      <main className="p-4 md:p-6 max-w-7xl mx-auto">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
