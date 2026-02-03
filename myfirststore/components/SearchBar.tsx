import React, { useState, useEffect } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

interface SearchBarProps {
  onSearch: (query: string, category: string) => void;
  initialCategory?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, initialCategory = "All" }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);

  // Debounce search to simulate "Live Search"
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(query, category);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, category, onSearch]);

  const clearSearch = () => setQuery('');

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 relative z-30">
      <div className="flex items-center w-full bg-white border-2 border-primary rounded-full shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
        
        {/* Category Dropdown (Desktop Only) */}
        <div className="hidden md:block border-r border-gray-100 relative group bg-gray-50/50 hover:bg-gray-100 transition-colors">
             <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="appearance-none bg-transparent py-3.5 pl-6 pr-10 text-sm font-medium text-gray-700 outline-none cursor-pointer h-full"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-primary transition-colors">
                <ChevronDown size={14} />
              </div>
        </div>

        {/* Input Field */}
        <div className="flex-1 relative flex items-center bg-white">
            <input
              type="text"
              placeholder="Search products, brands and more..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full py-3.5 px-4 text-gray-700 outline-none placeholder:text-gray-400 bg-transparent"
            />
        </div>

        {/* Right Side Icons (Inside Input Area) */}
        <div className="flex items-center gap-1 pr-2 bg-white h-full">
            {/* Clear Button */}
            {query && (
              <button 
                onClick={clearSearch} 
                className="p-2 text-gray-300 hover:text-gray-500 rounded-full hover:bg-gray-100 transition"
                title="Clear Search"
              >
                <X size={16} />
              </button>
            )}
        </div>

        {/* Search Button */}
        <button 
          className="bg-primary hover:bg-slate-800 text-white px-8 py-3.5 font-bold transition-colors flex items-center gap-2 h-full"
        >
           <Search size={20} />
           <span className="hidden sm:inline">Search</span>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;