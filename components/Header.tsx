import React from 'react';
import { ShoppingBag, Menu, Search, Heart, Zap } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onNavigate: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ cartItemCount, onOpenCart, onNavigate }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
      {/* Top Bar */}
      <div className="bg-gray-100 py-2 text-center text-xs font-medium text-black">
        Free Shipping & 60-Day Returns | <span className="underline cursor-pointer">Join Us</span>
      </div>

      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center cursor-pointer"
          onClick={() => onNavigate(Page.HOME)}
        >
          <Zap size={32} className="text-black fill-black" />
          <span className="ml-2 text-xl font-black tracking-tighter hidden md:block">VS</span>
        </div>

        {/* Desktop Nav - Centered */}
        <nav className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-8 text-sm font-bold text-black">
          <button onClick={() => onNavigate(Page.HOME)} className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">New & Featured</button>
          <button className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">Men</button>
          <button className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">Women</button>
          <button className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">Sale</button>
        </nav>

        {/* Actions - Right */}
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1.5 w-40 group hover:bg-gray-200 transition-colors">
            <Search size={20} className="text-gray-500" />
            <span className="ml-2 text-gray-400 text-sm font-medium">Search</span>
          </div>
          
          <button className="hidden sm:block hover:opacity-70 transition-opacity">
            <Heart size={24} />
          </button>

          <button 
            onClick={onOpenCart}
            className="relative hover:opacity-70 transition-opacity"
          >
            <ShoppingBag size={24} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-black rounded-full">
                {cartItemCount}
              </span>
            )}
          </button>
          
          <button className="md:hidden p-1 hover:bg-gray-100 rounded-full">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};