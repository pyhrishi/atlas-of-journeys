import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ROADTRIPS } from '../data/atlas';
import { useState, useEffect } from 'react';
import { JourneyBook, JourneyBookEntry } from '../types';
import { Save, ArrowLeft, Camera, CheckCircle2, Circle, Trash2 } from 'lucide-react';

const JourneyBookEditor = () => {
  const { roadtripId } = useParams<{ roadtripId: string }>();
  const navigate = useNavigate();
  const trip = ROADTRIPS.find(r => r.id === roadtripId);
  
  const [book, setBook] = useState<Partial<JourneyBook>>({
    roadtripId,
    customTitle: trip?.title || '',
    vehicleUsed: trip?.vehicleType || '',
    travelDates: {},
    entries: trip?.itinerary.map(day => ({
      day: day.day,
      completed: false,
      notes: '',
      photos: []
    })) || []
  });

  useEffect(() => {
    // Load existing book if it exists in localStorage
    const savedBooks = JSON.parse(localStorage.getItem('atlas_journey_books') || '[]');
    const existingBook = savedBooks.find((b: JourneyBook) => b.roadtripId === roadtripId);
    if (existingBook) {
      setBook(existingBook);
    }
  }, [roadtripId]);

  const handleSave = () => {
    const savedBooks = JSON.parse(localStorage.getItem('atlas_journey_books') || '[]');
    const bookToSave = {
      ...book,
      id: book.id || Math.random().toString(36).substr(2, 9),
      createdAt: book.createdAt || new Date().toISOString()
    } as JourneyBook;

    const existingIndex = savedBooks.findIndex((b: JourneyBook) => b.roadtripId === roadtripId);
    if (existingIndex >= 0) {
      savedBooks[existingIndex] = bookToSave;
    } else {
      savedBooks.push(bookToSave);
    }

    localStorage.setItem('atlas_journey_books', JSON.stringify(savedBooks));
    navigate(`/journey-book/view/${bookToSave.id}`);
  };

  const updateEntry = (day: number, updates: Partial<JourneyBookEntry>) => {
    setBook(prev => ({
      ...prev,
      entries: prev.entries?.map(e => e.day === day ? { ...e, ...updates } : e)
    }));
  };

  if (!trip) return <div className="p-24 text-center font-serif text-2xl">Journey not found.</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-6 py-24"
    >
      <header className="mb-16 space-y-8">
        <button 
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-atlas-muted hover:text-atlas-ink text-xs uppercase tracking-widest transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="space-y-4">
          <h2 className="text-atlas-muted text-xs uppercase tracking-[0.2em] font-medium">Personal Journey Book</h2>
          <input 
            type="text"
            value={book.customTitle}
            onChange={(e) => setBook({ ...book, customTitle: e.target.value })}
            className="text-6xl font-serif w-full bg-transparent border-b border-atlas-border focus:border-atlas-ink outline-none pb-4 transition-colors"
            placeholder="Journey Title"
          />
        </div>
      </header>

      <div className="space-y-16">
        {/* Metadata Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 p-10 bg-white rounded-2xl border border-atlas-border">
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest text-atlas-muted font-medium">Vehicle Used</label>
            <input 
              type="text"
              value={book.vehicleUsed}
              onChange={(e) => setBook({ ...book, vehicleUsed: e.target.value })}
              className="w-full bg-atlas-bg p-4 rounded-lg border border-atlas-border focus:border-atlas-ink outline-none transition-colors"
              placeholder="e.g. 1974 Alfa Romeo Spider"
            />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest text-atlas-muted font-medium">Travel Dates</label>
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="date"
                value={book.travelDates?.start || ''}
                onChange={(e) => setBook({ ...book, travelDates: { ...book.travelDates, start: e.target.value } })}
                className="w-full bg-atlas-bg p-4 rounded-lg border border-atlas-border focus:border-atlas-ink outline-none transition-colors text-sm"
              />
              <input 
                type="date"
                value={book.travelDates?.end || ''}
                onChange={(e) => setBook({ ...book, travelDates: { ...book.travelDates, end: e.target.value } })}
                className="w-full bg-atlas-bg p-4 rounded-lg border border-atlas-border focus:border-atlas-ink outline-none transition-colors text-sm"
              />
            </div>
          </div>
        </section>

        {/* Days Section */}
        <section className="space-y-12">
          <h3 className="text-xs uppercase tracking-widest font-medium text-atlas-muted border-b border-atlas-border pb-4">Daily Logs</h3>
          <div className="space-y-8">
            {book.entries?.map((entry) => {
              const tripDay = trip.itinerary.find(d => d.day === entry.day);
              return (
                <div key={entry.day} className="space-y-6 p-8 bg-white rounded-2xl border border-atlas-border">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-6">
                      <span className="text-3xl font-serif text-atlas-border">0{entry.day}</span>
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-atlas-muted mb-1">Day {entry.day}</div>
                        <h4 className="text-xl font-serif">{tripDay?.title}</h4>
                      </div>
                    </div>
                    <button 
                      onClick={() => updateEntry(entry.day, { completed: !entry.completed })}
                      className={`flex items-center gap-2 text-xs uppercase tracking-widest font-medium transition-colors ${entry.completed ? 'text-emerald-600' : 'text-atlas-muted hover:text-atlas-ink'}`}
                    >
                      {entry.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                      {entry.completed ? 'Completed' : 'Mark Done'}
                    </button>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest text-atlas-muted font-medium">Notes & Reflections</label>
                    <textarea 
                      value={entry.notes}
                      onChange={(e) => updateEntry(entry.day, { notes: e.target.value })}
                      className="w-full bg-atlas-bg p-6 rounded-xl border border-atlas-border focus:border-atlas-ink outline-none transition-colors min-h-[150px] resize-none leading-relaxed"
                      placeholder="Write your thoughts on this day's drive..."
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest text-atlas-muted font-medium">Photos</label>
                    <div className="flex flex-wrap gap-4">
                      {entry.photos.map((photo, idx) => (
                        <div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden group">
                          <img src={photo} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <button 
                            onClick={() => updateEntry(entry.day, { photos: entry.photos.filter((_, i) => i !== idx) })}
                            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={() => {
                          const url = prompt('Enter image URL (Unsplash recommended):');
                          if (url) updateEntry(entry.day, { photos: [...entry.photos, url] });
                        }}
                        className="w-24 h-24 rounded-lg border-2 border-dashed border-atlas-border flex flex-col items-center justify-center text-atlas-muted hover:text-atlas-ink hover:border-atlas-ink transition-all"
                      >
                        <Camera size={20} />
                        <span className="text-[8px] uppercase tracking-widest mt-2">Add Photo</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex justify-end pt-12">
          <button 
            onClick={handleSave}
            className="px-12 py-5 bg-atlas-ink text-atlas-bg rounded-full text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity flex items-center gap-3 shadow-2xl"
          >
            <Save size={18} /> Save Journey Book
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default JourneyBookEditor;
