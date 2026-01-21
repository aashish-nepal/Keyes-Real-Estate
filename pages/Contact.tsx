
import React from 'react';
import { BUSINESS_INFO } from '../constants';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-amber-600 font-bold tracking-widest uppercase mb-4 block">Get In Touch</span>
          <h1 className="text-5xl md:text-6xl font-serif">Let's Discuss Your <span className="italic">Next Move</span></h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-20">
          <div className="w-full lg:w-1/3">
            <div className="bg-slate-900 text-white p-12">
              <h3 className="text-2xl font-serif mb-8">Contact Information</h3>
              <div className="space-y-8">
                <div>
                  <div className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-2">Visit Our Office</div>
                  <p className="text-slate-300 font-light">{BUSINESS_INFO.address}</p>
                </div>
                <div>
                  <div className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-2">Call Directly</div>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-2xl font-serif hover:text-amber-500 transition-colors">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
                <div>
                  <div className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-2">Business Hours</div>
                  <p className="text-slate-300 font-light">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
              
              <div className="mt-16 pt-8 border-t border-slate-800">
                <div className="flex space-x-6">
                  <a href="#" className="hover:text-amber-500 transition-colors uppercase text-xs font-bold tracking-widest">Instagram</a>
                  <a href="#" className="hover:text-amber-500 transition-colors uppercase text-xs font-bold tracking-widest">Facebook</a>
                  <a href="#" className="hover:text-amber-500 transition-colors uppercase text-xs font-bold tracking-widest">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/3">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Full Name</label>
                <input type="text" className="border-b-2 border-slate-200 focus:border-amber-600 outline-none py-3 px-1 transition-all" placeholder="John Doe" />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</label>
                <input type="email" className="border-b-2 border-slate-200 focus:border-amber-600 outline-none py-3 px-1 transition-all" placeholder="john@example.com" />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Phone Number</label>
                <input type="tel" className="border-b-2 border-slate-200 focus:border-amber-600 outline-none py-3 px-1 transition-all" placeholder="(555) 555-5555" />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Interest</label>
                <select className="border-b-2 border-slate-200 focus:border-amber-600 outline-none py-3 px-1 transition-all bg-white">
                  <option>I'm looking to Buy</option>
                  <option>I'm looking to Sell</option>
                  <option>Just Curious / Consultation</option>
                </select>
              </div>
              <div className="flex flex-col space-y-2 md:col-span-2 mt-4">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Your Message</label>
                <textarea rows={4} className="border-b-2 border-slate-200 focus:border-amber-600 outline-none py-3 px-1 transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <div className="md:col-span-2 mt-8">
                <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold tracking-widest uppercase px-12 py-4 shadow-lg transform transition-all hover:-translate-y-1">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
        
        {/* Map Placeholder */}
        <div className="mt-24 h-96 bg-slate-100 relative group overflow-hidden">
          <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3302.2475471900574!2d-118.2185244!3d34.1400266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c3e1e2478d89%3A0x6d1e9e7e59f4f4a3!2s1412%20Colorado%20Blvd%2C%20Los%20Angeles%2C%20CA%2090041!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Keyes Real Estate Location"
            ></iframe>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
             <div className="bg-slate-900 text-white px-6 py-4 shadow-2xl flex items-center space-x-3">
               <div className="w-3 h-3 bg-amber-600 rounded-full animate-pulse"></div>
               <span className="font-serif italic font-bold">Keyes Real Estate</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
