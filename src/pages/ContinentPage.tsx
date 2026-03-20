import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { COUNTRIES } from '../data/atlas';
import { ChevronRight, Globe } from 'lucide-react';

const ContinentPage = () => {
  const { id } = useParams<{ id: string }>();
  const continentName = id?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const countries = COUNTRIES.filter(c => c.continent.toLowerCase().replace(' ', '-') === id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
        <div className="lg:col-span-1 space-y-8 sticky top-32 h-fit">
          <div className="w-24 h-24 rounded-full bg-atlas-ink text-white flex items-center justify-center mb-12">
            <Globe size={40} strokeWidth={1} />
          </div>
          <div className="space-y-4">
            <h2 className="text-atlas-muted text-xs uppercase tracking-[0.2em] font-medium">Continent</h2>
            <h1 className="text-6xl font-serif leading-tight">{continentName}</h1>
            <p className="text-atlas-muted text-lg leading-relaxed">
              Discover curated journeys through {continentName}. Each route is hand-picked for its cultural significance, scenic beauty, and driving pleasure.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="space-y-12">
            <div className="flex justify-between items-center border-b border-atlas-border pb-6">
              <h3 className="text-xs uppercase tracking-widest font-medium text-atlas-muted">Countries</h3>
              <span className="text-xs uppercase tracking-widest font-medium text-atlas-muted">{countries.length} Curated</span>
            </div>
            
            <div className="divide-y divide-atlas-border">
              {countries.map((country) => (
                <Link 
                  key={country.id}
                  to={`/country/${country.id}`}
                  className="group py-12 flex justify-between items-center hover:px-4 transition-all duration-300"
                >
                  <div className="space-y-4 max-w-lg">
                    <h4 className="text-4xl font-serif group-hover:italic transition-all">{country.name}</h4>
                    <p className="text-atlas-muted leading-relaxed line-clamp-2">{country.description}</p>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right hidden sm:block">
                      <div className="text-2xl font-serif">{country.roadtripCount}</div>
                      <div className="text-[10px] uppercase tracking-widest text-atlas-muted">Journeys</div>
                    </div>
                    <ChevronRight className="text-atlas-muted group-hover:text-atlas-ink group-hover:translate-x-1 transition-all" size={24} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContinentPage;
