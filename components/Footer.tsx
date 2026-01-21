
import React from 'react';
import { BUSINESS_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-6">KEYES <span className="text-amber-600 italic font-light">Real Estate</span></h2>
            <p className="text-slate-400 font-light leading-relaxed mb-8">
              Providing exceptional real estate services throughout Los Angeles. Our local expertise and client-focused approach set us apart in the hillside markets.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.791h-2.96v-3.429h2.96v-2.528c0-2.933 1.792-4.529 4.406-4.529 1.252 0 2.327.094 2.641.135v3.061h-1.811c-1.424 0-1.699.677-1.699 1.67v2.191h3.391l-.441 3.429h-2.95v8.791h6.038c.732 0 1.325-.593 1.325-1.324v-21.351c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest border-b border-amber-600 inline-block pb-2">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Property Search</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Featured Listings</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Market Reports</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Buying Guide</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Selling Strategy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest border-b border-amber-600 inline-block pb-2">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-amber-600 mr-3 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-amber-600 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition-colors">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-amber-600 mr-3 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-widest border-b border-amber-600 inline-block pb-2">Newsletter</h4>
            <p className="text-slate-400 mb-6 font-light italic">Stay updated with the latest LA market trends.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-slate-800 border-none px-4 py-3 text-white focus:ring-1 focus:ring-amber-600 outline-none transition-all"
              />
              <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 tracking-widest transition-all">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-10 text-center text-slate-500 text-sm">
  <p>
    © {new Date().getFullYear()} Keyes Real Estate. All rights reserved. Licensed in CA.
  </p>

  <div className="mt-2 space-x-4">
    <a href="#" className="hover:text-amber-600">Privacy Policy</a>
    <span>|</span>
    <a href="#" className="hover:text-amber-600">Terms of Service</a>
    <span>|</span>
    <a href="#" className="hover:text-amber-600">Fair Housing</a>
  </div>

  {/* Owner / Developer credit */}
  <p className="mt-4 text-xs text-amber-600 font-bold">
  Designed & Developed by{" "}
    <a
      href="https://aashish-nepal.com.np"
      target="_blank"
      rel="noopener noreferrer"
      className="text-amber-600"
    >
      Aashish Nepal
    </a>
  </p>
</div>

      </div>
    </footer>
  );
};
