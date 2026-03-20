import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ROADTRIPS } from '../data/atlas';
import { ArrowLeft, Clock, MapPin, Gauge, Calendar, Car, ChevronDown, BookOpen } from 'lucide-react';
import { useState } from 'react';
import Map from '../components/Map';

const RoadtripDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const trip = ROADTRIPS.find(r => r.slug === slug);
  const [openDay, setOpenDay] = useState<number | null>(1);

  if (!trip) return <div className="p-24 text-center font-serif text-2xl">Journey not found.</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-atlas-bg"
    >
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden">
        <img 
          src={trip.heroImage} 
          alt={trip.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-atlas-bg" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-12 max-w-7xl mx-auto w-full">
          <div className="space-y-8 max-w-4xl">
            <button 
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-xs uppercase tracking-widest transition-colors mb-12"
            >
              <ArrowLeft size={16} /> Back to Atlas
            </button>
            
            <div className="space-y-4">
              <div className="flex items-center gap-6 text-white/80 text-[10px] uppercase tracking-[0.2em] font-medium">
                <span>{trip.country}</span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span>{trip.duration} Days</span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span>{trip.distance} KM</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-serif text-white leading-tight tracking-tight">
                {trip.title}
              </h1>
              <p className="text-white/90 text-2xl font-serif italic max-w-2xl">
                {trip.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-8">
              <Link 
                to={`/journey-book/edit/${trip.id}`}
                className="px-8 py-4 bg-white text-atlas-ink rounded-full text-sm uppercase tracking-widest font-medium hover:bg-atlas-bg transition-colors flex items-center gap-3 shadow-xl"
              >
                <BookOpen size={18} /> Create My Journey Book
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* Left Column: Editorial */}
          <div className="lg:col-span-7 space-y-24">
            <section className="space-y-8">
              <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-atlas-muted">Editorial Overview</h2>
              <div className="space-y-6 text-xl leading-relaxed font-serif text-atlas-ink/90">
                <p>{trip.overview}</p>
                <div className="pt-8 border-t border-atlas-border">
                  <h3 className="text-sm uppercase tracking-widest font-medium mb-4">Why this journey matters</h3>
                  <p className="text-lg font-sans text-atlas-muted leading-relaxed">{trip.whyItMatters}</p>
                </div>
              </div>
            </section>

            <section className="space-y-12">
              <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-atlas-muted">The Itinerary</h2>
              <div className="space-y-4">
                {trip.itinerary.map((day) => (
                  <div key={day.day} className="border border-atlas-border rounded-xl overflow-hidden bg-white">
                    <button 
                      onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
                      className="w-full p-8 flex justify-between items-center hover:bg-atlas-bg/50 transition-colors"
                    >
                      <div className="flex items-center gap-8">
                        <span className="text-4xl font-serif text-atlas-border">0{day.day}</span>
                        <div className="text-left">
                          <div className="text-xs uppercase tracking-widest text-atlas-muted mb-1">Day {day.day}</div>
                          <h4 className="text-2xl font-serif">{day.title}</h4>
                        </div>
                      </div>
                      <ChevronDown className={`text-atlas-muted transition-transform ${openDay === day.day ? 'rotate-180' : ''}`} size={24} />
                    </button>
                    {openDay === day.day && (
                      <div className="px-8 pb-8 pt-0 space-y-8">
                        <p className="text-atlas-muted leading-relaxed text-lg">{day.description}</p>
                        {day.pois.length > 0 && (
                          <div className="space-y-4">
                            <h5 className="text-[10px] uppercase tracking-widest text-atlas-muted">Points of Interest</h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {day.pois.map(poi => (
                                <div key={poi.id} className="p-4 bg-atlas-bg rounded-lg border border-atlas-border">
                                  <div className="text-sm font-medium mb-1">{poi.name}</div>
                                  <div className="text-xs text-atlas-muted leading-relaxed">{poi.description}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Metadata & Map */}
          <div className="lg:col-span-5 space-y-12">
            <div className="bg-white p-10 rounded-2xl border border-atlas-border shadow-sm space-y-10 sticky top-32">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-atlas-muted"><Calendar size={14} /> <span className="text-[10px] uppercase tracking-widest">Best Season</span></div>
                  <div className="text-sm font-medium">{trip.bestSeason}</div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-atlas-muted"><Car size={14} /> <span className="text-[10px] uppercase tracking-widest">Vehicle Type</span></div>
                  <div className="text-sm font-medium">{trip.vehicleType}</div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-atlas-muted"><Gauge size={14} /> <span className="text-[10px] uppercase tracking-widest">Difficulty</span></div>
                  <div className="text-sm font-medium">{trip.difficulty}</div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-atlas-muted"><MapPin size={14} /> <span className="text-[10px] uppercase tracking-widest">Distance</span></div>
                  <div className="text-sm font-medium">{trip.distance} KM</div>
                </div>
              </div>

              <div className="space-y-8 pt-10 border-t border-atlas-border">
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-widest text-atlas-muted">Road Conditions</h4>
                  <p className="text-sm leading-relaxed">{trip.roadConditions}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-widest text-atlas-muted">Local Knowledge</h4>
                  <p className="text-sm leading-relaxed italic">"{trip.localKnowledge}"</p>
                </div>
              </div>

              <div className="h-96 rounded-xl overflow-hidden shadow-inner">
                <Map 
                  markers={trip.itinerary.flatMap(d => d.pois.map(p => ({ coordinates: p.coordinates, title: p.name })))}
                  center={trip.itinerary[0].pois[0]?.coordinates || [14.48, 40.63]}
                  route={trip.routePolyline ? JSON.parse(trip.routePolyline) : []}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RoadtripDetail;
