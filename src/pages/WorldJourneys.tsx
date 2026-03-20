import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ROADTRIPS } from '../data/atlas';
import { Globe, ArrowRight, Clock, MapPin } from 'lucide-react';

const WorldJourneys = () => {
  const worldJourneys = ROADTRIPS.filter(r => r.continent === 'World');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <header className="mb-24 space-y-6 max-w-3xl">
        <div className="w-16 h-16 rounded-full bg-atlas-ink text-white flex items-center justify-center mb-8">
          <Globe size={32} strokeWidth={1} />
        </div>
        <h1 className="text-7xl font-serif tracking-tight">World Journeys</h1>
        <p className="text-atlas-muted text-xl leading-relaxed">
          Transcontinental odysseys that cross borders, cultures, and time zones. These are the legendary routes that define the spirit of exploration.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-24">
        {worldJourneys.map((trip) => (
          <Link 
            key={trip.id}
            to={`/roadtrip/${trip.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={trip.heroImage} 
                alt={trip.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-6 text-atlas-muted text-[10px] uppercase tracking-[0.2em] font-medium">
                  <div className="flex items-center gap-2"><Clock size={14} /> {trip.duration} Days</div>
                  <div className="flex items-center gap-2"><MapPin size={14} /> {trip.distance} KM</div>
                </div>
                <h2 className="text-5xl font-serif leading-tight group-hover:italic transition-all">{trip.title}</h2>
                <p className="text-atlas-muted text-lg leading-relaxed">{trip.subtitle}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-atlas-border">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-atlas-muted mb-1">Best Season</div>
                  <div className="text-sm font-medium">{trip.bestSeason}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-atlas-muted mb-1">Vehicle</div>
                  <div className="text-sm font-medium">{trip.vehicleType}</div>
                </div>
              </div>

              <div className="inline-flex items-center gap-3 text-sm uppercase tracking-widest font-medium group-hover:gap-5 transition-all">
                Explore Odyssey <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
};

export default WorldJourneys;
