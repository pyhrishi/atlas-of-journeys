import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ROADTRIPS } from '../data/atlas';
import { useState, useEffect } from 'react';
import { JourneyBook } from '../types';
import { ArrowLeft, Edit3, Calendar, Car, Map as MapIcon, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

interface JourneyBookViewProps {
  listOnly?: boolean;
}

const JourneyBookView = ({ listOnly = false }: JourneyBookViewProps) => {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const [books, setBooks] = useState<JourneyBook[]>([]);
  const [book, setBook] = useState<JourneyBook | null>(null);

  useEffect(() => {
    const savedBooks = JSON.parse(localStorage.getItem('atlas_journey_books') || '[]');
    setBooks(savedBooks);
    if (bookId) {
      const found = savedBooks.find((b: JourneyBook) => b.id === bookId);
      setBook(found || null);
    }
  }, [bookId]);

  if (listOnly) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="max-w-4xl mx-auto px-6 py-24"
      >
        <header className="mb-24 space-y-6">
          <h1 className="text-7xl font-serif tracking-tight">My Journeys</h1>
          <p className="text-atlas-muted text-xl leading-relaxed">
            Your personal collection of road monographs. Each book is a testament to the miles covered and memories made.
          </p>
        </header>

        {books.length === 0 ? (
          <div className="text-center py-24 border-2 border-dashed border-atlas-border rounded-3xl">
            <div className="text-atlas-muted font-serif text-2xl mb-8">You haven't created any journey books yet.</div>
            <Link to="/" className="inline-flex items-center gap-3 px-8 py-4 bg-atlas-ink text-atlas-bg rounded-full text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity">
              Explore the Atlas
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {books.map((b) => {
              const trip = ROADTRIPS.find(r => r.id === b.roadtripId);
              return (
                <Link 
                  key={b.id}
                  to={`/journey-book/view/${b.id}`}
                  className="group p-8 bg-white border border-atlas-border rounded-2xl flex justify-between items-center hover:shadow-lg transition-all"
                >
                  <div className="flex gap-8 items-center">
                    <div className="w-24 h-32 rounded-lg overflow-hidden bg-atlas-bg flex-shrink-0">
                      <img src={trip?.heroImage} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                    </div>
                    <div className="space-y-2">
                      <div className="text-[10px] uppercase tracking-widest text-atlas-muted">
                        {b.travelDates.start ? format(new Date(b.travelDates.start), 'MMMM yyyy') : 'Undated'}
                      </div>
                      <h3 className="text-3xl font-serif group-hover:italic transition-all">{b.customTitle}</h3>
                      <div className="text-sm text-atlas-muted">{trip?.country} • {trip?.distance} KM</div>
                    </div>
                  </div>
                  <ChevronRight className="text-atlas-muted group-hover:text-atlas-ink group-hover:translate-x-1 transition-all" size={24} />
                </Link>
              );
            })}
          </div>
        )}
      </motion.div>
    );
  }

  if (!book) return <div className="p-24 text-center font-serif text-2xl">Journey book not found.</div>;
  const trip = ROADTRIPS.find(r => r.id === book.roadtripId);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white min-h-screen"
    >
      {/* Monograph Cover */}
      <section className="max-w-5xl mx-auto px-6 py-32 min-h-screen flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <button 
            onClick={() => navigate('/my-journeys')}
            className="inline-flex items-center gap-2 text-atlas-muted hover:text-atlas-ink text-xs uppercase tracking-widest transition-colors"
          >
            <ArrowLeft size={16} /> My Journeys
          </button>
          <Link 
            to={`/journey-book/edit/${book.roadtripId}`}
            className="inline-flex items-center gap-2 text-atlas-muted hover:text-atlas-ink text-xs uppercase tracking-widest transition-colors"
          >
            <Edit3 size={16} /> Edit Book
          </Link>
        </div>

        <div className="space-y-12 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-atlas-muted font-medium">A Road Monograph</div>
          <h1 className="text-8xl md:text-9xl font-serif tracking-tight leading-none">
            {book.customTitle}
          </h1>
          <div className="text-2xl font-serif italic text-atlas-muted">
            {trip?.subtitle}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-t border-atlas-border pt-12">
          <div className="space-y-4">
            <div className="text-[10px] uppercase tracking-widest text-atlas-muted">Traveler</div>
            <div className="text-xl font-serif">Personal Journey</div>
          </div>
          <div className="space-y-4 text-right">
            <div className="text-[10px] uppercase tracking-widest text-atlas-muted">Dates</div>
            <div className="text-xl font-serif">
              {book.travelDates.start && book.travelDates.end ? (
                `${format(new Date(book.travelDates.start), 'MMM d')} — ${format(new Date(book.travelDates.end), 'MMM d, yyyy')}`
              ) : 'Undated Journey'}
            </div>
          </div>
        </div>
      </section>

      {/* Overview Page */}
      <section className="max-w-5xl mx-auto px-6 py-32 border-t border-atlas-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <h2 className="text-4xl font-serif">The Route</h2>
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-atlas-bg flex items-center justify-center text-atlas-ink">
                  <MapIcon size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-atlas-muted">Distance</div>
                  <div className="text-lg font-serif">{trip?.distance} KM</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-atlas-bg flex items-center justify-center text-atlas-ink">
                  <Car size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-atlas-muted">Vehicle</div>
                  <div className="text-lg font-serif">{book.vehicleUsed}</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-atlas-bg flex items-center justify-center text-atlas-ink">
                  <Calendar size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-atlas-muted">Duration</div>
                  <div className="text-lg font-serif">{trip?.duration} Days</div>
                </div>
              </div>
            </div>
          </div>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img src={trip?.heroImage} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Daily Pages */}
      {book.entries.map((entry, idx) => {
        const tripDay = trip?.itinerary.find(d => d.day === entry.day);
        const isEven = idx % 2 === 0;
        
        return (
          <section key={entry.day} className="max-w-5xl mx-auto px-6 py-32 border-t border-atlas-border">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-24 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
              <div className="space-y-12">
                <div className="space-y-4">
                  <div className="text-6xl font-serif text-atlas-border">0{entry.day}</div>
                  <h3 className="text-4xl font-serif">{tripDay?.title}</h3>
                </div>
                <div className="prose prose-lg font-serif italic text-atlas-ink/80 leading-relaxed">
                  {entry.notes || "No reflections recorded for this day."}
                </div>
                {entry.completed && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-[10px] uppercase tracking-widest font-bold">
                    Route Completed
                  </div>
                )}
              </div>
              <div className="space-y-8">
                {entry.photos.length > 0 ? (
                  <div className="grid grid-cols-1 gap-8">
                    {entry.photos.map((photo, pIdx) => (
                      <div key={pIdx} className="aspect-[3/2] rounded-xl overflow-hidden shadow-lg">
                        <img src={photo} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="aspect-[3/2] rounded-xl bg-atlas-bg flex items-center justify-center text-atlas-muted italic font-serif">
                    No visual records for this day.
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* Closing Reflection */}
      <section className="max-w-3xl mx-auto px-6 py-48 text-center space-y-12">
        <div className="w-px h-24 bg-atlas-border mx-auto" />
        <h2 className="text-4xl font-serif italic">The road ends, but the journey remains.</h2>
        <div className="text-xs uppercase tracking-widest text-atlas-muted">
          Created on {format(new Date(book.createdAt), 'MMMM d, yyyy')}
        </div>
      </section>
    </motion.div>
  );
};

export default JourneyBookView;
