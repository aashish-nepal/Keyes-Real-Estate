
import React from 'react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 hover:scale-105"
        style={{ backgroundImage: 'url("https://picsum.photos/seed/luxury-la/1920/1080")' }}
      >
        <div className="absolute inset-0 luxury-gradient"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <div className="mb-6 flex justify-center items-center space-x-2 animate-fade-in">
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm font-semibold tracking-widest uppercase">4.9/5 Rating • 203 Reviews</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 max-w-5xl mx-auto leading-tight">
          Trusted Los Angeles <br /> <span className="italic">Real Estate Experts</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Proven results. Exceptional service. We specialize in Highland Park, Eagle Rock, and Mount Washington hillside properties.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
          <button 
            onClick={() => onNavigate('buy')}
            className="w-full md:w-auto px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold tracking-widest transition-all transform hover:-translate-y-1 shadow-xl"
          >
            BUY WITH US
          </button>
          <button 
            onClick={() => onNavigate('sell')}
            className="w-full md:w-auto px-10 py-4 bg-white hover:bg-slate-100 text-slate-900 font-bold tracking-widest transition-all transform hover:-translate-y-1 shadow-xl"
          >
            SELL WITH US
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};
