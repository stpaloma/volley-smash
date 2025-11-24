import React from 'react';
import { Product } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import { Plus } from 'lucide-react';

interface ProductListProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ onProductClick, onAddToCart }) => {
  return (
    <section className="pb-24">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-baseline mb-8">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black uppercase">Trending Now</h2>
          <div className="flex space-x-6 text-sm md:text-base font-bold text-gray-500">
            <button className="text-black border-b-2 border-black pb-1 hidden sm:block">All</button>
            <button className="hover:text-black transition-colors hidden sm:block">Power</button>
            <button className="hover:text-black transition-colors hidden sm:block">Control</button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
          {MOCK_PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="group cursor-pointer"
              onClick={() => onProductClick(product)}
            >
              {/* Image Box - Full Bleed Style */}
              <div className="relative aspect-[4/5] bg-gray-100 mb-6 overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {product.id === 'p1' && (
                  <span className="absolute top-4 left-4 text-xs font-bold text-black bg-white px-3 py-1 uppercase tracking-wider">
                    Best Seller
                  </span>
                )}
                {product.category === 'Power' && product.id !== 'p1' && (
                   <span className="absolute top-4 left-4 text-xs font-bold text-white bg-black px-3 py-1 uppercase tracking-wider">
                    New
                  </span>
                )}
                
                {/* Quick Add Button */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product);
                  }}
                  className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white z-10"
                  aria-label="Add to cart"
                >
                  <Plus size={20} />
                </button>
              </div>

              {/* Product Info - Nike Minimalist */}
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-black text-xl leading-tight tracking-tight">
                    {product.name}
                  </h3>
                  <span className="font-medium text-black">
                    ${product.price}
                  </span>
                </div>
                <p className="text-gray-500 text-sm font-medium">
                  {product.category} Series
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};