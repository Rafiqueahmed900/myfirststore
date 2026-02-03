
import React, { useState, useMemo, useCallback } from 'react';
import { ShoppingBag, Filter, ChevronDown, SlidersHorizontal, X, ArrowUpDown, Search } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { SortOption } from '../types';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

const Shop: React.FC = () => {
  const [filteredParams, setFilteredParams] = useState({ query: '', category: 'All' });
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.NEWEST);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);

  const handleSearch = useCallback((query: string, category: string) => {
    setFilteredParams({ query, category });
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    const { query, category } = filteredParams;

    if (category !== "All") {
      result = result.filter(p => p.category === category);
    }

    if (query) {
      const lowerQuery = query.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery)
      );
    }

    result = result.filter(p => {
        const price = p.offerPrice || p.price;
        return price >= priceRange[0] && price <= priceRange[1];
    });

    switch (sortOption) {
      case SortOption.PRICE_LOW_HIGH:
        result.sort((a, b) => (a.offerPrice || a.price) - (b.offerPrice || b.price));
        break;
      case SortOption.PRICE_HIGH_LOW:
        result.sort((a, b) => (b.offerPrice || b.price) - (a.offerPrice || a.price));
        break;
      case SortOption.POPULAR:
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [filteredParams, sortOption, priceRange]);

  const FiltersContent = () => (
    <div className="space-y-12">
      <div>
        <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-8 border-b border-white/10 pb-4">Department</h3>
        <div className="space-y-4">
            {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center gap-4 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                        <input 
                            type="radio" 
                            name="category" 
                            checked={filteredParams.category === cat}
                            onChange={() => setFilteredParams(prev => ({ ...prev, category: cat }))}
                            className="peer appearance-none w-5 h-5 border border-white/20 rounded-full checked:border-accent transition-all"
                        />
                        <div className="absolute w-2 h-2 rounded-full bg-accent opacity-0 peer-checked:opacity-100 transition-opacity" />
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-widest transition-colors ${filteredParams.category === cat ? 'text-accent' : 'text-slate group-hover:text-white'}`}>
                        {cat}
                    </span>
                </label>
            ))}
        </div>
      </div>

      <div>
         <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-8 border-b border-white/10 pb-4">Acquisition Value</h3>
         <div className="px-2">
            <input 
                type="range" 
                min="0" 
                max="200000" 
                step="1000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full h-[1px] bg-white/10 appearance-none cursor-pointer accent-accent"
            />
            <div className="flex justify-between mt-6 text-[9px] font-black text-slate uppercase tracking-widest">
                <span>Rs 0</span>
                <span className="text-white">Rs {priceRange[1].toLocaleString()}</span>
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="bg-primary min-h-screen pb-24">
      <div className="bg-gradient-to-b from-primary/50 to-primary border-b border-white/5 mb-16">
        <div className="max-w-7xl mx-auto px-10 py-32">
          <span className="text-accent font-black text-[10px] uppercase tracking-[0.5em] mb-6 block">The Showroom</span>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter italic leading-none">The 2050 Vault</h1>
          <p className="text-slate mt-8 text-lg font-light max-w-2xl leading-relaxed">Curated intelligence. Silent luxury. Discover the pieces that define a generation of elite acquisition.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-10">
        <div className="mb-16">
          <SearchBar onSearch={handleSearch} initialCategory={filteredParams.category} />
        </div>

        <div className="flex flex-col lg:flex-row gap-20">
          <div className="hidden lg:block w-72 shrink-0">
             <div className="sticky top-32 space-y-12">
                <div className="flex items-center gap-4 text-white">
                    <SlidersHorizontal size={18} className="text-accent" />
                    <h2 className="font-black text-[10px] uppercase tracking-[0.3em]">System Filters</h2>
                </div>
                <FiltersContent />
             </div>
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap justify-between items-center gap-8 mb-16 pb-8 border-b border-white/5">
              <div className="flex items-center gap-8">
                  <button onClick={() => setIsMobileFiltersOpen(true)} className="lg:hidden flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-white bg-white/5 px-6 py-3 rounded-sm border border-white/10"><Filter size={14} /> Refine</button>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate/40">Registered Assets: <span className="text-white">{filteredProducts.length}</span></span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative group">
                    <select 
                      value={sortOption} 
                      onChange={(e) => setSortOption(e.target.value as SortOption)} 
                      className="appearance-none bg-transparent text-white text-[10px] font-black uppercase tracking-[0.2em] pr-10 outline-none cursor-pointer"
                    >
                    {Object.values(SortOption).map(opt => (
                        <option key={opt} value={opt} className="bg-primary text-white">{opt}</option>
                    ))}
                    </select>
                    <ArrowUpDown size={12} className="absolute right-0 top-1/2 -translate-y-1/2 text-accent pointer-events-none" />
                </div>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-12">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-40 border border-white/5 rounded-[40px] bg-white/[0.01]">
                    <Search size={48} className="text-white/10 mb-8" />
                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">No Assets Found</h3>
                    <p className="text-slate mt-2 text-sm uppercase tracking-widest">Adjust your transmission parameters.</p>
                    <button onClick={() => {setFilteredParams({ query: '', category: 'All' }); setPriceRange([0, 200000]);}} className="mt-12 text-accent font-black uppercase tracking-[0.3em] text-[10px] border-b border-accent pb-1 hover:text-white hover:border-white transition-all">Reset System</button>
                </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Overlay */}
      {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden">
              <div className="absolute inset-0 bg-primary/90 backdrop-blur-xl" onClick={() => setIsMobileFiltersOpen(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-primary p-12 shadow-2xl overflow-y-auto border-l border-white/5 animate-in slide-in-from-right duration-500">
                  <div className="flex justify-between items-center mb-16">
                      <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Filters</h2>
                      <button onClick={() => setIsMobileFiltersOpen(false)} className="text-slate hover:text-white"><X size={24} /></button>
                  </div>
                  <FiltersContent />
                  <button onClick={() => setIsMobileFiltersOpen(false)} className="mt-20 w-full bg-accent text-primary py-6 rounded-sm font-black uppercase tracking-[0.3em] text-[10px] shadow-gold-glow">Apply Parameters</button>
              </div>
          </div>
      )}
    </div>
  );
};

export default Shop;
