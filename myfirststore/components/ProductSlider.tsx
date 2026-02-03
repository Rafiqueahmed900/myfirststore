
import React from 'react';
import { PRODUCTS } from '../data/mockData';
import ProductCard from './ProductCard';

const ProductSlider: React.FC = () => {
  return (
    <div className="w-full py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 mb-12 flex justify-between items-end">
            <div>
                <span className="text-accent text-sm font-bold tracking-widest uppercase block mb-2">Exclusive</span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900">Featured Products</h2>
            </div>
            <a href="/shop" className="hidden md:block text-gray-900 font-bold border-b-2 border-gray-900 pb-1 hover:text-accent hover:border-accent transition-colors">
                View All
            </a>
        </div>
        
        {/* Scrollable Container */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-12 px-4 md:px-8 max-w-[1920px] mx-auto custom-scrollbar">
            {PRODUCTS.slice(0, 10).map((product) => (
                <div key={product.id} className="snap-start shrink-0 w-[280px] md:w-[320px]">
                    <ProductCard product={product} />
                </div>
            ))}
        </div>
    </div>
  );
};

export default ProductSlider;
