import React from 'react';

interface HeaderProps {
  toggleDarkMode: () => void;
  darkMode: boolean;
  modelAlias: string;
  setModelAlias: (alias: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ toggleDarkMode, darkMode, modelAlias, setModelAlias }) => {
  return (
    <header className="p-4 border-b flex justify-between items-center sticky top-0 bg-white dark:bg-gray-900 dark:border-gray-800 z-10 transition-colors duration-200">
      {/* LEFT SIDE: Logo & Title */}
      <div className="flex items-center space-x-2">
        {/* Inline SVG Logo (Safe, doesn't require a file) */}
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 text-white"
          >
            <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
            <path d="M21.18 8.02c-1-2.3-2.85-4.17-5.16-5.18" />
            <path d="M3 12a9 9 0 0 1 9-9" />
          </svg>
        </div>
        <h1 className="text-xl font-bold dark:text-white">GenAI Chat</h1>
      </div>

      {/* RIGHT SIDE: Grouped Dropdown & Buttons */}
      <div className="flex items-center gap-4">
        {/* Model Dropdown */}
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-lg p-1 border dark:border-gray-700">
          <select
            value={modelAlias}
            onChange={(e) => setModelAlias(e.target.value)}
            className="bg-transparent border-none text-sm font-medium text-gray-700 dark:text-gray-200 focus:ring-0 cursor-pointer py-1 px-2 outline-none"
          >
            <option value="fast">Fast (1B-Q4_0)</option>
            <option value="accurate">Accurate (1B-Q8_0)</option>
          </select>
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-1" />

        {/* Dark Mode Button */}
        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-yellow-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};