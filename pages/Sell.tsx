
import React from 'react';

export const Sell: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row-reverse gap-20 items-center mb-24">
          <div className="w-full lg:w-1/2">
            <span className="text-amber-600 font-bold tracking-widest uppercase mb-4 block">Maximum Results</span>
            <h1 className="text-5xl md:text-6xl font-serif mb-8">Sell Your Home <br /><span className="italic">At Record Prices</span></h1>
            <p className="text-slate-600 text-lg font-light leading-relaxed mb-8">
              Selling a property in Los Angeles requires more than just a sign on the lawn. It requires a sophisticated marketing engine, elite presentation, and a psychological understanding of today's luxury buyer. We transform properties into experiences that command attention and top dollar.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="border-l-4 border-amber-600 pl-6">
                  <h4 className="font-bold text-slate-900 uppercase tracking-widest text-sm mb-2">Elite Staging</h4>
                  <p className="text-slate-500 text-xs italic">Maximize visual appeal and emotional connection.</p>
               </div>
               <div className="border-l-4 border-amber-600 pl-6">
                  <h4 className="font-bold text-slate-900 uppercase tracking-widest text-sm mb-2">High-End Media</h4>
                  <p className="text-slate-500 text-xs italic">Professional photography, 4K video, and drone footage.</p>
               </div>
               <div className="border-l-4 border-amber-600 pl-6">
                  <h4 className="font-bold text-slate-900 uppercase tracking-widest text-sm mb-2">Global Reach</h4>
                  <p className="text-slate-500 text-xs italic">Strategic digital targeting and international exposure.</p>
               </div>
               <div className="border-l-4 border-amber-600 pl-6">
                  <h4 className="font-bold text-slate-900 uppercase tracking-widest text-sm mb-2">Negotiation</h4>
                  <p className="text-slate-500 text-xs italic">Relentless advocacy for the highest possible sale price.</p>
               </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
             <img src="https://picsum.photos/seed/sell-house/800/1000" alt="Beautiful Modern Living Room" className="w-full h-auto shadow-2xl" />
          </div>
        </div>

        <section className="bg-slate-50 p-12 lg:p-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif mb-12 italic">What is your home worth in today's market?</h2>
            <p className="text-slate-600 text-lg font-light mb-12">
              Receive a customized, data-driven market analysis of your property. No obligation, just expert insight.
            </p>
            <form className="flex flex-col md:flex-row gap-4 justify-center" onSubmit={(e) => e.preventDefault()}>
               <input type="text" placeholder="Your Property Address" className="w-full md:w-2/3 px-6 py-4 outline-none border border-slate-200 focus:border-amber-600 transition-all" />
               <button className="bg-slate-900 text-white font-bold tracking-widest uppercase px-10 py-4 hover:bg-slate-800 transition-all">Get Estimate</button>
            </form>
          </div>
        </section>

        <section className="py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl font-serif font-bold text-amber-600 mb-2">15</div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-900">Avg. Days on Market</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-serif font-bold text-amber-600 mb-2">108%</div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-900">List to Sale Price</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-serif font-bold text-amber-600 mb-2">$2B+</div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-900">Team Career Sales</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-serif font-bold text-amber-600 mb-2">100%</div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-900">Success Rate</div>
          </div>
        </section>
      </div>
    </div>
  );
};
