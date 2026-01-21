
import React from 'react';
import { BUSINESS_INFO } from '../constants';

export const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="w-full lg:w-1/2 relative">
            <img 
              src="https://picsum.photos/seed/team/800/1000" 
              alt="Keyes Real Estate Team" 
              className="w-full h-auto shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute -bottom-10 -right-10 hidden xl:block w-64 h-64 bg-amber-600 p-10 text-white">
               <div className="text-5xl font-serif font-bold mb-2">15+</div>
               <div className="text-xs font-bold uppercase tracking-widest">Years of Local Excellence</div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <span className="text-amber-600 font-bold tracking-widest uppercase mb-4 block">About Us</span>
            <h1 className="text-5xl md:text-6xl font-serif mb-8">Unrivaled Expertise, <br /><span className="italic">Personal Connection</span></h1>
            <p className="text-slate-600 text-lg font-light leading-relaxed mb-6">
              At Keyes Real Estate, we believe that real estate is more than just property—it's about the people and the neighborhoods that make Los Angeles truly unique. With over 15 years of experience in the Northeast LA market, we've built our reputation on transparency, professionalism, and relentless advocacy for our clients.
            </p>
            <p className="text-slate-600 text-lg font-light leading-relaxed mb-8">
              We specialize in the historic hillside properties of Mount Washington, the charming bungalows of Highland Park and Eagle Rock, and the modern urban spaces of DTLA. Our team combines deep data analysis with local market intuition to deliver results that consistently exceed expectations.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-tight">Our Philosophy</h4>
                <p className="text-sm text-slate-500">Client-first communication and meticulous attention to every detail of the transaction.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-tight">Our Results</h4>
                <p className="text-sm text-slate-500">Consistently ranking in the top 1% of agents in Los Angeles for sales volume.</p>
              </div>
            </div>
          </div>
        </div>

        <section className="bg-slate-50 p-12 md:p-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-serif mb-8 italic text-slate-700">"Our mission is to empower our clients through expert guidance, empowering them to make informed decisions and build long-term wealth through real estate."</h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto"></div>
          </div>
        </section>
      </div>
    </div>
  );
};
