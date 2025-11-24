
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { CartSidebar } from './components/CartSidebar';
import { AiAssistant } from './components/AiAssistant';
import { CheckoutForm } from './components/CheckoutForm';
import { CartItem, Product, Page } from './types';
import { CheckCircle, Twitter, Facebook, Youtube, Instagram } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckoutSuccess = () => {
    setCartItems([]);
    setCurrentPage(Page.SUCCESS);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage(Page.PRODUCT_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simple Router Switch
  const renderContent = () => {
    switch (currentPage) {
      case Page.CHECKOUT:
        return (
          <div className="container mx-auto px-6 min-h-screen pt-10 pb-20 animate-fade-in">
            <CheckoutForm 
              total={cartTotal} 
              onSuccess={handleCheckoutSuccess}
              onBack={() => {
                setCurrentPage(Page.HOME);
                setIsCartOpen(true);
              }}
            />
          </div>
        );
      case Page.PRODUCT_DETAIL:
        if (!selectedProduct) return null;
        return (
          <ProductDetail 
            product={selectedProduct}
            onAddToCart={addToCart}
            onBack={() => setCurrentPage(Page.HOME)}
          />
        );
      case Page.SUCCESS:
        return (
          <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6 animate-fade-in">
            <div className="w-20 h-20 bg-volt-400 rounded-full flex items-center justify-center mb-6">
              <CheckCircle size={40} className="text-black" />
            </div>
            <h1 className="text-4xl font-black text-black uppercase tracking-tight mb-4">You're In The Game</h1>
            <p className="text-gray-500 max-w-md mb-8">
              Order Confirmed. We'll email you when your gear ships.
            </p>
            <button 
              onClick={() => setCurrentPage(Page.HOME)}
              className="px-8 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        );
      case Page.HOME:
      default:
        return (
          <div className="animate-fade-in">
            <Hero />
            <ProductList 
              onProductClick={handleProductClick} 
              onAddToCart={addToCart}
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-black selection:bg-volt-400 selection:text-black">
      <Header 
        cartItemCount={cartItemCount} 
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={setCurrentPage}
      />
      
      <main className="flex-1">
        {renderContent()}
      </main>

      {/* Nike Style Footer */}
      <footer className="bg-[#111111] text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
            
            {/* Column 1 - Condensed Bold */}
            <div className="space-y-4">
              <h4 className="font-black uppercase tracking-tight text-sm font-sans">Find A Store</h4>
              <h4 className="font-black uppercase tracking-tight text-sm font-sans">Become A Member</h4>
              <h4 className="font-black uppercase tracking-tight text-sm font-sans">Send Us Feedback</h4>
              <h4 className="font-black uppercase tracking-tight text-sm font-sans">Student Discounts</h4>
            </div>

            {/* Column 2 - Help */}
            <div>
              <h4 className="font-bold uppercase tracking-tight text-sm mb-4 text-gray-400">Get Help</h4>
              <ul className="space-y-3 text-xs text-gray-400 font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">Order Status</li>
                <li className="hover:text-white cursor-pointer transition-colors">Shipping & Delivery</li>
                <li className="hover:text-white cursor-pointer transition-colors">Returns</li>
                <li className="hover:text-white cursor-pointer transition-colors">Payment Options</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
              </ul>
            </div>

            {/* Column 3 - About */}
            <div>
              <h4 className="font-bold uppercase tracking-tight text-sm mb-4 text-gray-400">About Volley & Smash</h4>
              <ul className="space-y-3 text-xs text-gray-400 font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">News</li>
                <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-white cursor-pointer transition-colors">Investors</li>
                <li className="hover:text-white cursor-pointer transition-colors">Sustainability</li>
              </ul>
            </div>

            {/* Column 4 - Social */}
            <div className="flex justify-start md:justify-end space-x-2">
              <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-white hover:text-black transition-colors cursor-pointer flex items-center justify-center">
                <Twitter size={14} />
              </div>
              <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-white hover:text-black transition-colors cursor-pointer flex items-center justify-center">
                <Facebook size={14} />
              </div>
              <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-white hover:text-black transition-colors cursor-pointer flex items-center justify-center">
                <Youtube size={14} />
              </div>
              <div className="w-8 h-8 bg-gray-700 rounded-full hover:bg-white hover:text-black transition-colors cursor-pointer flex items-center justify-center">
                <Instagram size={14} />
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-xs text-gray-500 font-medium">
            <div className="flex items-center mb-4 md:mb-0">
              <span className="text-white mr-2">USA</span>
              <span>© 2025 Volley & Smash, Inc. All Rights Reserved</span>
            </div>
            <div className="flex space-x-6">
              <span className="hover:text-white cursor-pointer transition-colors">Guides</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Sale</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Use</span>
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            </div>
          </div>
        </div>
      </footer>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setCurrentPage(Page.CHECKOUT);
        }}
      />

      <AiAssistant />
    </div>
  );
};

export default App;
