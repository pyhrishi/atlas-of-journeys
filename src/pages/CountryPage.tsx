import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ROADTRIPS, COUNTRIES } from '../data/atlas';
import { ArrowRight, Clock, MapPin, Gauge } from 'lucide-react';

const CountryPage = () => {
  const { id } = useParams<{ id: string }>();
  const country = COUNTRIES.find(c => c.id === id);
  const roadtrips = ROADTRIPS.filter(r => r.country.toLowerCase() === country?.name.toLowerCase());

  if (!country) return <div className="p-24 text-center font-serif text-2xl">Country not found.</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <header className="mb-24 space-y-6 max-w-3xl">
        <div className="flex items-center gap-4 text-atlas-muted text-xs uppercase tracking-widest">
          <Link to="/" className="hover:text-atlas-ink transition-colors">Atlas</Link>
          <span className="w-1 h-1 rounded-full bg-atlas-border" />
          <Link to={`/continent/${country.continent.toLowerCase().replace(' ', '-')}`} className="hover:text-atlas-ink transition-colors">{country.continent}</Link>
        </div>
        <h1 className="text-7xl font-serif tracking-tight">{country.name}</h1>
        <p className="text-atlas-muted text-xl leading-relaxed">
          {country.description}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-24">
        {roadtrips.map((trip) => (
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
                  <div className="flex items-center gap-2"><Gauge size={14} /> {trip.difficulty}</div>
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
                View Journey Details <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
};

export default CountryPage;
