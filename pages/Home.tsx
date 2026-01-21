
import React from 'react';
import { Hero } from '../components/Hero';
import { PropertyCard } from '../components/PropertyCard';
import { PROPERTIES, TESTIMONIALS, BUSINESS_INFO } from '../constants';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="pt-0">
      <Hero onNavigate={onNavigate} />

      {/* Trust Banner */}
      <section className="bg-slate-50 py-16 border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-serif font-bold text-slate-900 mb-2">{BUSINESS_INFO.rating}/5</div>
              <div className="text-amber-600 font-bold tracking-widest text-xs uppercase">Client Satisfaction</div>
              <div className="text-slate-400 text-sm mt-1">{BUSINESS_INFO.reviewsCount} Google Reviews</div>
            </div>
            <div className="border-x border-slate-200">
              <div className="text-4xl font-serif font-bold text-slate-900 mb-2">$500M+</div>
              <div className="text-amber-600 font-bold tracking-widest text-xs uppercase">Total Sales Volume</div>
              <div className="text-slate-400 text-sm mt-1">Exceptional Results Guaranteed</div>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-slate-900 mb-2">15+</div>
              <div className="text-amber-600 font-bold tracking-widest text-xs uppercase">Years Experience</div>
              <div className="text-slate-400 text-sm mt-1">Local Market Specialists</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Success <span className="italic">Stories</span></h2>
              <p className="text-slate-500 max-w-xl">
                Our recent sales results speak for themselves. We consistently help our clients achieve record-breaking prices and smooth transactions.
              </p>
            </div>
            <button 
              onClick={() => onNavigate('success')}
              className="text-amber-600 font-bold tracking-widest uppercase border-b-2 border-amber-600 pb-1 hover:text-amber-700 transition-colors"
            >
              View All Listings
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PROPERTIES.slice(0, 3).map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Buying / Selling Split */}
      <section className="flex flex-col lg:flex-row min-h-[600px]">
        <div className="w-full lg:w-1/2 relative flex items-center p-12 lg:p-24 overflow-hidden group">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://picsum.photos/seed/buying/1200/800")' }}></div>
          <div className="absolute inset-0 bg-slate-900/60"></div>
          <div className="relative z-10 text-white">
            <h2 className="text-4xl font-serif mb-6">Buying With Us</h2>
            <p className="text-slate-200 mb-8 font-light text-lg leading-relaxed">
              Navigating the competitive Los Angeles market requires a strategic partner. We provide exclusive access, expert negotiation, and deep neighborhood insights.
            </p>
            <button 
              onClick={() => onNavigate('buy')}
              className="px-8 py-3 bg-white text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-100 transition-all"
            >
              Start Searching
            </button>
          </div>
        </div>
        <div className="w-full lg:w-1/2 relative flex items-center p-12 lg:p-24 overflow-hidden group">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://picsum.photos/seed/selling/1200/800")' }}></div>
          <div className="absolute inset-0 bg-amber-900/60"></div>
          <div className="relative z-10 text-white">
            <h2 className="text-4xl font-serif mb-6">Selling With Us</h2>
            <p className="text-slate-200 mb-8 font-light text-lg leading-relaxed">
              We maximize your property's value through elite staging, high-end marketing, and a massive buyer network. Let's get you top dollar.
            </p>
            <button 
              onClick={() => onNavigate('sell')}
              className="px-8 py-3 bg-slate-900 text-white font-bold tracking-widest uppercase hover:bg-slate-800 transition-all"
            >
              Get Home Value
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">What Our <span className="italic">Clients Say</span></h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-10 shadow-sm border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex text-amber-500 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-slate-600 italic leading-relaxed mb-8">"{t.text}"</p>
                </div>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-xs text-amber-600 font-bold uppercase tracking-widest">{t.location} Buyer</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto bg-slate-900 text-white py-20 px-10 relative">
             <div className="absolute top-0 left-0 w-full h-1 bg-amber-600"></div>
             <h2 className="text-4xl font-serif mb-6">Ready to find your <span className="italic text-amber-600">dream home?</span></h2>
             <p className="text-slate-400 mb-10 text-lg font-light">
               Contact Keyes Real Estate today for a personalized consultation.
             </p>
             <button 
               onClick={() => onNavigate('contact')}
               className="px-12 py-4 border-2 border-white hover:bg-white hover:text-slate-900 font-bold tracking-widest transition-all"
             >
               GET IN TOUCH
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};
