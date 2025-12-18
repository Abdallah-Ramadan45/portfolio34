import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import RecentWork from './components/RecentWork';
import AIIntegration from './components/AIIntegration';
import GeoLayers from './components/GeoLayers';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import TrustedBy from './components/TrustedBy';
import About from './components/About';
import SocialFeed from './components/SocialFeed';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30">
      <Navbar />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <RecentWork />
        <AIIntegration />
        <GeoLayers />
        <Process />
        <Testimonials />
        <TrustedBy />
        <About />
        <SocialFeed />
        <div className="mt-auto">
            <Marquee />
        </div>
      </main>
      
      {/* Simple Footer */}
      <footer className="py-8 text-center text-gray-600 text-xs border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
            <p>&copy; {new Date().getFullYear()} Abdallah Ramadan Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;