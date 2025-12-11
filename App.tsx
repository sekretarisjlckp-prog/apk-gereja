import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Announcements } from './components/Announcements';
import { Financials } from './components/Financials';
import { ServiceForms } from './components/Forms';
import { BibleAssistant } from './components/BibleAssistant';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero onNavigate={setActiveTab} />
            <Announcements />
          </>
        );
      case 'announcements':
        return <Announcements />;
      case 'financials':
        return <Financials />;
      case 'services':
        return <ServiceForms />;
      case 'assistant':
        return <BibleAssistant />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <Hero onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
