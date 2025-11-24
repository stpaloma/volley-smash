import React from 'react';
import { Product } from '../types';
import { Heart, Truck, RotateCcw, Check } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  return (
    <div className="container mx-auto px-6 pt-6 md:pt-10 pb-20 animate-fade-in">
      {/* Breadcrumb / Back */}
      <button 
        onClick={onBack} 
        className="text-sm text-gray-500 hover:text-black mb-6 font-bold uppercase tracking-wide flex items-center"
      >
        <span className="mr-2">←</span> Back to Shop
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16">
        {/* Images (Left Side - Nike style grid) */}
        <div className="md:col-span-7 space-y-4">
          {/* Main Hero Image */}
          <div className="aspect-[4/5] bg-gray-100 overflow-hidden cursor-zoom-in relative group">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
          
          {/* Secondary Detail Shots (Mocked for demo) */}
          <div className="grid grid-cols-2 gap-4">
             <div className="aspect-square bg-gray-100 overflow-hidden relative">
                <img src={product.imageUrl} alt="Detail 1" className="w-full h-full object-cover scale-150" />
             </div>
             <div className="aspect-square bg-gray-100 overflow-hidden flex items-center justify-center bg-gray-900 text-white">
                <div className="text-center p-4">
                  <span className="block text-3xl font-black mb-2">CFS</span>
                  <span className="text-xs font-bold tracking-widest uppercase text-gray-400">Carbon Friction Surface</span>
                </div>
             </div>
          </div>
        </div>

        {/* Details (Right Side - Sticky) */}
        <div className="md:col-span-5">
          <div className="sticky top-24">
            <div className="mb-6">
              <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-black uppercase mb-2">{product.name}</h1>
              <div className="flex justify-between items-center">
                <p className="text-gray-500 font-medium">{product.category} Pickleball Paddle</p>
                <p className="text-xl font-bold text-black">${product.price}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
               <p className="text-gray-700 text-base leading-relaxed">
                {product.description}
               </p>
            </div>

            {/* Features List (Bullets) */}
            <div className="mb-10">
              <h3 className="font-bold text-sm uppercase tracking-wide mb-4">Benefits</h3>
              <ul className="space-y-3">
                {product.features.map((feat, i) => (
                  <li key={i} className="text-black text-sm font-medium flex items-start">
                    <Check size={16} className="mr-3 mt-0.5 text-black flex-shrink-0" /> 
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="space-y-4 mb-10">
              <button 
                onClick={() => onAddToCart(product)}
                className="w-full bg-black text-white py-5 rounded-full font-bold text-lg hover:opacity-80 transition-opacity active:scale-[0.99]"
              >
                Add to Bag
              </button>
              <button className="w-full border border-gray-300 text-black py-5 rounded-full font-bold hover:border-black transition-colors flex items-center justify-center gap-2">
                Favorite <Heart size={20} />
              </button>
            </div>

            {/* Shipping Info */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
               <div className="flex items-start gap-4">
                 <Truck size={20} className="mt-1 flex-shrink-0" />
                 <div>
                   <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Free Shipping & Returns</h4>
                   <p className="text-xs text-gray-500 leading-relaxed">
                     Free standard shipping on all orders over $100. 
                   </p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <RotateCcw size={20} className="mt-1 flex-shrink-0" />
                 <div>
                   <h4 className="font-bold text-sm uppercase tracking-wide mb-1">Reviews (42)</h4>
                   <div className="flex text-black text-xs mb-1">★★★★★</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};