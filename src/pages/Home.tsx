import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ROADTRIPS, COUNTRIES } from '../data/atlas';
import { ArrowRight, Map as MapIcon, BookOpen } from 'lucide-react';
import { useState, useEffect } from 'react';
import { JourneyBook } from '../types';

const Home = () => {
  const featuredRoadtrip = ROADTRIPS[0];
  const continents = ['Europe', 'North America', 'Asia', 'South America', 'Africa', 'Oceania'];
  const [myJourneys, setMyJourneys] = useState<JourneyBook[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('atlas_journey_books') || '[]');
    setMyJourneys(saved);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      {/* Hero Section */}
      <section className="mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-atlas-muted text-xs uppercase tracking-[0.3em] font-semibold">Featured Journey</h2>
              <h1 className="text-7xl md:text-9xl font-serif leading-[0.9] tracking-tighter">
                The <span className="italic font-light">Amalfi</span> Ribbon
              </h1>
              <p className="text-atlas-muted text-xl max-w-md leading-relaxed font-serif italic">
                A vertical odyssey along the Tyrrhenian Sea, where the road is a thread connecting pastel villages to the infinite blue.
              </p>
            </div>
            <Link 
              to={`/roadtrip/${featuredRoadtrip.slug}`}
              className="inline-flex items-center gap-4 px-10 py-5 bg-atlas-ink text-atlas-bg rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:opacity-90 transition-all hover:gap-6 shadow-xl"
            >
              Explore Journey <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src={featuredRoadtrip.heroImage} 
              alt={featuredRoadtrip.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12 text-white space-y-2">
              <div className="text-xs uppercase tracking-[0.3em] opacity-70 font-medium">Italy</div>
              <div className="text-4xl font-serif tracking-tight">Costiera Amalfitana</div>
            </div>
          </div>
        </div>
      </section>

      {/* My Journeys Preview (Conditional) */}
      {myJourneys.length > 0 && (
        <section className="mb-32 p-12 bg-white border border-atlas-border rounded-3xl shadow-sm">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <h2 className="text-atlas-muted text-xs uppercase tracking-[0.2em] font-medium">Your Collection</h2>
              <h3 className="text-4xl font-serif">Recent Journey Books</h3>
            </div>
            <Link to="/my-journeys" className="text-atlas-muted hover:text-atlas-ink text-xs uppercase tracking-widest font-bold flex items-center gap-2 transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {myJourneys.slice(0, 3).map((book) => {
              const trip = ROADTRIPS.find(r => r.id === book.roadtripId);
              return (
                <Link 
                  key={book.id}
                  to={`/journey-book/view/${book.id}`}
                  className="group space-y-4"
                >
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-atlas-bg border border-atlas-border shadow-inner">
                    <img src={trip?.heroImage} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-widest text-atlas-muted">{trip?.country}</div>
                    <h4 className="text-xl font-serif group-hover:italic transition-all">{book.customTitle}</h4>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Continents Grid */}
      <section className="mb-32">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <h2 className="text-atlas-muted text-xs uppercase tracking-[0.2em] font-medium">The Atlas</h2>
            <h3 className="text-5xl font-serif">Explore by Continent</h3>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {continents.map((continent) => {
            const countryCount = COUNTRIES.filter(c => c.continent === continent).length;
            return (
              <Link 
                key={continent}
                to={`/continent/${continent.toLowerCase().replace(' ', '-')}`}
                className="group block p-10 bg-white border border-atlas-border rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="flex justify-between items-start mb-16">
                  <div className="w-14 h-14 rounded-full bg-atlas-bg flex items-center justify-center group-hover:bg-atlas-ink group-hover:text-white transition-all duration-500">
                    <MapIcon size={24} strokeWidth={1.5} />
                  </div>
                  <div className="text-atlas-muted text-[10px] uppercase tracking-[0.2em] font-bold">
                    {countryCount} {countryCount === 1 ? 'Country' : 'Countries'}
                  </div>
                </div>
                <h4 className="text-3xl font-serif group-hover:translate-x-2 transition-transform">{continent}</h4>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Roadtrips */}
      <section className="pb-24">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <h2 className="text-atlas-muted text-xs uppercase tracking-[0.2em] font-medium">Curated Routes</h2>
            <h3 className="text-5xl font-serif">Legendary Roadtrips</h3>
          </div>
          <Link to="/world-journeys" className="text-atlas-muted hover:text-atlas-ink text-xs uppercase tracking-widest font-bold flex items-center gap-2 transition-colors">
            View All Journeys <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {ROADTRIPS.slice(1, 3).map((trip) => (
            <Link 
              key={trip.id}
              to={`/roadtrip/${trip.slug}`}
              className="group space-y-8"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-2xl shadow-lg">
                <img 
                  src={trip.heroImage} 
                  alt={trip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-atlas-muted text-[10px] uppercase tracking-[0.2em] font-bold">
                  <span>{trip.country}</span>
                  <span className="w-1 h-1 rounded-full bg-atlas-border" />
                  <span>{trip.duration} Days</span>
                </div>
                <h4 className="text-4xl font-serif leading-tight group-hover:italic transition-all">{trip.title}</h4>
                <p className="text-atlas-muted text-lg leading-relaxed font-serif italic max-w-xl">{trip.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
