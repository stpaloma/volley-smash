import React, { useState } from 'react';
import { CreditCard, Lock, CheckCircle, AlertCircle } from 'lucide-react';

interface CheckoutFormProps {
  total: number;
  onSuccess: () => void;
  onBack: () => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ total, onSuccess, onBack }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);

    // Simulate Stripe API call
    setTimeout(() => {
      // 90% chance of success for demo
      if (Math.random() > 0.1) {
        onSuccess();
      } else {
        setError('Card declined. Please try a different payment method.');
        setIsProcessing(false);
      }
    }, 2000);
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 my-10">
      <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Secure Checkout</h2>
          <p className="text-sm text-slate-400 flex items-center mt-1">
            <Lock size={12} className="mr-1" /> Encrypted by Stripe
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400">Total Due</div>
          <div className="text-2xl font-bold text-pickle-400">${total.toFixed(2)}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm flex items-center">
            <AlertCircle size={16} className="mr-2" />
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pickle-500 focus:outline-none transition-all" placeholder="you@example.com" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Card Information</label>
            <div className="border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-pickle-500 transition-all">
              <div className="flex items-center border-b border-gray-200 bg-gray-50 px-3">
                <CreditCard size={20} className="text-gray-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Card number" 
                  className="w-full p-3 bg-transparent outline-none font-mono"
                  pattern="\d*"
                  maxLength={19}
                  required
                />
              </div>
              <div className="flex bg-gray-50">
                <input 
                  type="text" 
                  placeholder="MM / YY" 
                  className="w-1/2 p-3 border-r border-gray-200 bg-transparent outline-none text-center"
                  maxLength={5}
                  required
                />
                <input 
                  type="text" 
                  placeholder="CVC" 
                  className="w-1/2 p-3 bg-transparent outline-none text-center"
                  maxLength={4}
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Cardholder Name</label>
            <input type="text" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pickle-500 focus:outline-none transition-all" placeholder="Full Name" />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isProcessing}
          className="w-full py-4 bg-pickle-600 hover:bg-pickle-700 text-white font-bold rounded-xl shadow-lg shadow-pickle-500/30 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Processing...
            </>
          ) : (
            `Pay $${total.toFixed(2)}`
          )}
        </button>
        
        <button 
          type="button" 
          onClick={onBack}
          className="w-full text-sm text-gray-500 hover:text-slate-900"
        >
          Return to Cart
        </button>
      </form>
    </div>
  );
};