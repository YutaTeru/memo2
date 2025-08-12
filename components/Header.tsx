
import React from 'react';
import ThemeToggle from './ThemeToggle';
import { Search } from 'lucide-react';

interface HeaderProps {
  onSearch: (term: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center justify-between sticky top-0 z-10">
      <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">Memo App</h1>
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="検索..."
            onChange={(e) => onSearch(e.target.value)}
            className="pl-10 pr-4 py-2 w-40 sm:w-64 rounded-full bg-gray-100 dark:bg-gray-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
