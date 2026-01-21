
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { SuccessStories } from './pages/SuccessStories';
import { Buy } from './pages/Buy';
import { Sell } from './pages/Sell';
import { Contact } from './pages/Contact';
import { Chatbot } from './components/Chatbot';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={navigate} />;
      case 'about': return <About />;
      case 'success': return <SuccessStories />;
      case 'buy': return <Buy />;
      case 'sell': return <Sell />;
      case 'contact': return <Contact />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={navigate} currentPage={currentPage} />
      
      <main className="flex-grow overflow-x-hidden">
        {renderPage()}
      </main>

      <Footer />
      
      {/* AI Chatbot Assistant */}
      <Chatbot />
      
      {/* Floating Contact Trigger for Mobile (Optional, hidden if Chatbot is primary) */}
      <div className="fixed bottom-24 right-6 z-40 md:hidden">
        <button 
          onClick={() => navigate('contact')}
          className="bg-amber-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center animate-pulse opacity-90"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default App;
