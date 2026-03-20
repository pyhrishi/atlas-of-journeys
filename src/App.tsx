import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Globe, BookOpen, Menu, X, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Pages (to be created)
import Home from './pages/Home';
import ContinentPage from './pages/ContinentPage';
import CountryPage from './pages/CountryPage';
import RoadtripDetail from './pages/RoadtripDetail';
import JourneyBookEditor from './pages/JourneyBookEditor';
import JourneyBookView from './pages/JourneyBookView';
import WorldJourneys from './pages/WorldJourneys';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Atlas', path: '/', icon: Compass },
    { name: 'World Journeys', path: '/world-journeys', icon: Globe },
    { name: 'My Journeys', path: '/my-journeys', icon: BookOpen },
  ];

  return (
    <nav className="z-50 bg-atlas-bg/80 backdrop-blur-md border-b border-atlas-border flex-shrink-0">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-serif text-2xl tracking-tight font-semibold group-hover:opacity-70 transition-opacity">
            ATLAS <span className="italic font-light">of</span> JOURNEYS
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-sm uppercase tracking-widest font-medium transition-colors hover:text-atlas-ink",
                location.pathname === item.path ? "text-atlas-ink" : "text-atlas-muted"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-atlas-ink"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-atlas-bg border-b border-atlas-border p-6 flex flex-col gap-6 shadow-xl"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-serif flex items-center justify-between",
                  location.pathname === item.path ? "text-atlas-ink" : "text-atlas-muted"
                )}
              >
                {item.name}
                <ChevronRight size={18} />
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  return (
    <Router>
      <div className="h-full flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-grow overflow-y-auto no-scrollbar">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/continent/:id" element={<ContinentPage />} />
              <Route path="/country/:id" element={<CountryPage />} />
              <Route path="/roadtrip/:slug" element={<RoadtripDetail />} />
              <Route path="/world-journeys" element={<WorldJourneys />} />
              <Route path="/journey-book/edit/:roadtripId" element={<JourneyBookEditor />} />
              <Route path="/journey-book/view/:bookId" element={<JourneyBookView />} />
              <Route path="/my-journeys" element={<JourneyBookView listOnly />} />
            </Routes>
          </AnimatePresence>
        </main>
        
        <footer className="bg-atlas-bg border-t border-atlas-border py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="font-serif text-xl tracking-tight">
              ATLAS <span className="italic font-light">of</span> JOURNEYS
            </div>
            <div className="text-atlas-muted text-xs uppercase tracking-widest">
              © {new Date().getFullYear()} Curated Digital Road Atlas. All Rights Reserved.
            </div>
            <div className="flex gap-6 text-atlas-muted text-xs uppercase tracking-widest">
              <a href="#" className="hover:text-atlas-ink transition-colors">Privacy</a>
              <a href="#" className="hover:text-atlas-ink transition-colors">Terms</a>
              <a href="#" className="hover:text-atlas-ink transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
