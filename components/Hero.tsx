import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="w-full mb-12">
      <div className="relative h-[80vh] w-full overflow-hidden bg-gray-900">
        {/* Background Image */}
        <div className="absolute inset-0">
           <img 
            src="https://images.unsplash.com/photo-1530143311094-34d807799e8f?q=80&w=2069&auto=format&fit=crop"
            alt="Pickleball Court"
            className="w-full h-full object-cover object-center opacity-60"
           />
        </div>
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-16 px-6 md:px-12">
          <div className="max-w-4xl">
            <p className="text-white font-medium mb-2 text-lg tracking-wide">Volley & Smash Pro Series</p>
            <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-8">
              DOMINATE<br/>
              THE KITCHEN
            </h1>
            
            <p className="text-white text-lg mb-8 max-w-lg font-medium">
              Engineered for the US pro circuit. Experience the perfect balance of explosive power and surgical precision.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors text-sm tracking-wide">
                Shop Paddles
              </button>
              <button className="bg-transparent border border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-black transition-colors text-sm tracking-wide">
                Learn The Tech
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Hero Banner */}
      <div className="py-16 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl font-black uppercase tracking-tight mb-4">Feel The Difference</h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Our 2025 collection features the new Carbon Friction Surface technology. 
          Designed for players who refuse to compromise on spin or power.
        </p>
      </div>
    </div>
  );
};