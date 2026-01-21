
import React from 'react';
import { PropertyCard } from '../components/PropertyCard';
import { PROPERTIES } from '../constants';

export const SuccessStories: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-amber-600 font-bold tracking-widest uppercase mb-4 block">Proven Results</span>
            <h1 className="text-5xl md:text-6xl font-serif">Featured <span className="italic">Success Stories</span></h1>
            <p className="text-slate-500 mt-6 text-lg font-light">
              From historic hillside estates to modern urban lofts, discover how we've helped our clients navigate the complex Los Angeles market and achieve their real estate goals.
            </p>
          </div>
          <div className="flex space-x-4">
             <button className="px-6 py-2 border border-slate-900 text-slate-900 font-bold uppercase text-xs tracking-widest hover:bg-slate-900 hover:text-white transition-all">All Properties</button>
             <button className="px-6 py-2 border border-slate-200 text-slate-400 font-bold uppercase text-xs tracking-widest hover:border-slate-900 hover:text-slate-900 transition-all">Recently Sold</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROPERTIES.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        
        <div className="mt-24 bg-slate-50 p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-12">
           <div className="w-full lg:w-1/2">
              <h2 className="text-4xl font-serif mb-6">Want to see your home featured here?</h2>
              <p className="text-slate-600 text-lg font-light mb-8">
                Our strategic marketing and pricing experts are ready to showcase your property to a global audience of qualified buyers.
              </p>
              <button className="bg-slate-900 text-white font-bold tracking-widest uppercase px-10 py-4 hover:bg-slate-800 transition-all">Get a Free Market Analysis</button>
           </div>
           <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/sold1/400/400" alt="Sold 1" className="w-full grayscale opacity-50" />
              <img src="https://picsum.photos/seed/sold2/400/400" alt="Sold 2" className="w-full grayscale opacity-50" />
           </div>
        </div>
      </div>
    </div>
  );
};
