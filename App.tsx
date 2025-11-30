import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Team } from './components/Team';
import { Appointment } from './components/Appointment';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans" dir="rtl">
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <About />
        <Services />
        <Team />
        <Testimonials />
        <Appointment />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;