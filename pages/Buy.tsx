
import React from 'react';

export const Buy: React.FC = () => {
  const steps = [
    { title: "Personal Consultation", desc: "We sit down to understand your needs, lifestyle, and long-term investment goals." },
    { title: "Financial Blueprint", desc: "Guidance on local lending landscape and securing competitive pre-approvals." },
    { title: "Curated Search", desc: "Access to off-market properties and early viewings in high-demand neighborhoods." },
    { title: "Winning Offer Strategy", desc: "Expert negotiation and contract structuring to win in multiple-offer situations." },
    { title: "Closing Excellence", desc: "Managing inspections, appraisals, and the closing process with precision." }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-24">
          <div className="w-full lg:w-1/2">
            <span className="text-amber-600 font-bold tracking-widest uppercase mb-4 block">Buy With Confidence</span>
            <h1 className="text-5xl md:text-6xl font-serif mb-8">Your Gateway to <br /><span className="italic">Northeast LA Living</span></h1>
            <p className="text-slate-600 text-lg font-light leading-relaxed mb-8">
              Buying a home in Los Angeles is a monumental step. We provide the data, insight, and steady hand needed to navigate this competitive landscape. Our deep knowledge of hillside topography, local schools, and neighborhood trends gives our buyers a distinct advantage.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                 <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                 <span className="font-medium">Exclusive Off-Market Listings</span>
              </div>
              <div className="flex items-center space-x-3">
                 <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                 <span className="font-medium">Strategic Multiple-Offer Navigation</span>
              </div>
              <div className="flex items-center space-x-3">
                 <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                 <span className="font-medium">Hillside Property Specialist Guidance</span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
             <img src="https://picsum.photos/seed/buy-house/800/1000" alt="Beautiful House Interior" className="w-full h-auto shadow-2xl" />
          </div>
        </div>

        <section className="py-20 border-t border-slate-100">
           <h2 className="text-4xl font-serif mb-16 text-center">The Buying <span className="italic">Journey</span></h2>
           <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
              {steps.map((step, idx) => (
                <div key={idx} className="relative">
                   <div className="text-6xl font-serif text-slate-100 absolute -top-10 -left-4 font-bold z-0">{idx + 1}</div>
                   <div className="relative z-10">
                      <h4 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </section>

        <section className="bg-slate-900 text-white p-12 lg:p-20 text-center">
           <h2 className="text-3xl font-serif mb-6">Ready to find your place?</h2>
           <p className="text-slate-400 max-w-2xl mx-auto mb-10">Sign up for our exclusive buyer alerts and get new listings delivered directly to your inbox before they hit the market.</p>
           <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold tracking-widest uppercase px-12 py-4 transition-all">Start My Search</button>
        </section>
      </div>
    </div>
  );
};
