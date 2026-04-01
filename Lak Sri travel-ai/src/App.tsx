import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Compass, 
  ArrowRight, 
  Sparkles, 
  Loader2, 
  ChevronRight,
  Clock,
  CheckCircle2,
  Camera
} from 'lucide-react';
import { cn } from './lib/utils';
import { generateItinerary, type Itinerary } from './services/gemini';

export default function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await generateItinerary(query);
      setItinerary(data);
    } catch (err) {
      console.error(err);
      setError('Failed to craft your journey. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg selection:bg-accent selection:text-white">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="flex justify-between items-center mb-24">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <Compass className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-medium tracking-tight">Vagabond AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#" className="hover:text-white transition-colors">Discover</a>
            <a href="#" className="hover:text-white transition-colors">Destinations</a>
            <a href="#" className="hover:text-white transition-colors">Journal</a>
            <button className="px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
              Sign In
            </button>
          </nav>
        </header>

        <AnimatePresence mode="wait">
          {!itinerary && !loading ? (
            <motion.div 
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl"
            >
              <h1 className="text-7xl md:text-9xl font-serif leading-[0.9] mb-8 tracking-tighter">
                Craft your <br />
                <span className="italic text-accent">bespoke</span> journey.
              </h1>
              <p className="text-xl text-white/60 max-w-xl mb-12 leading-relaxed">
                Experience travel redefined. Our AI architect designs unique itineraries 
                tailored to your soul's curiosity. Where shall we go?
              </p>

              <form onSubmit={handleSearch} className="relative group max-w-2xl">
                <div className="absolute -inset-1 bg-gradient-to-r from-accent to-orange-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md">
                  <div className="pl-6 text-white/40">
                    <Search size={20} />
                  </div>
                  <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. A 5-day culinary tour of Tokyo"
                    className="w-full bg-transparent px-4 py-6 text-lg focus:outline-none placeholder:text-white/20"
                  />
                  <button 
                    type="submit"
                    className="mr-4 px-6 py-3 bg-accent text-white rounded-xl font-medium hover:bg-accent/90 transition-all flex items-center gap-2"
                  >
                    Plan <ArrowRight size={18} />
                  </button>
                </div>
              </form>

              {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}

              <div className="mt-12 flex flex-wrap gap-4">
                {['Kyoto Zen Retreat', 'Amalfi Coast Drive', 'Icelandic Highlands', 'Safari in Serengeti'].map((suggestion) => (
                  <button 
                    key={suggestion}
                    onClick={() => setQuery(suggestion)}
                    className="px-4 py-2 rounded-full border border-white/10 text-sm text-white/40 hover:border-accent hover:text-accent transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="relative mb-8">
                <Loader2 className="w-16 h-16 text-accent animate-spin" />
                <Sparkles className="absolute top-0 right-0 text-accent animate-pulse" />
              </div>
              <h2 className="text-3xl font-serif mb-4 italic">Curating your experience...</h2>
              <p className="text-white/40 max-w-xs">
                We're consulting local experts and mapping the finest routes for your adventure.
              </p>
            </motion.div>
          ) : (
            <motion.div 
              key="itinerary"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-12"
            >
              {/* Itinerary Header */}
              <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-12">
                <div className="max-w-2xl">
                  <button 
                    onClick={() => setItinerary(null)}
                    className="mb-8 text-sm text-white/40 hover:text-accent flex items-center gap-1 transition-colors"
                  >
                    <ChevronRight className="rotate-180 w-4 h-4" /> Back to search
                  </button>
                  <h2 className="text-6xl md:text-8xl font-serif tracking-tighter mb-6">
                    {itinerary?.destination}
                  </h2>
                  <p className="text-xl text-white/60 leading-relaxed italic">
                    "{itinerary?.summary}"
                  </p>
                </div>
                <div className="flex gap-4">
                  <button className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                    <Camera className="w-6 h-6 text-white/60" />
                  </button>
                  <button className="px-8 py-4 bg-accent text-white rounded-full font-medium hover:bg-accent/90 transition-all">
                    Book This Trip
                  </button>
                </div>
              </div>

              {/* Highlights Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {itinerary?.highlights.map((highlight, i) => (
                  <div key={i} className="glass p-8 rounded-3xl group hover:border-accent/50 transition-all">
                    <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
                      <Sparkles size={24} />
                    </div>
                    <h3 className="text-xl font-medium mb-2">{highlight}</h3>
                    <p className="text-sm text-white/40">Curated highlight for your specific journey.</p>
                  </div>
                ))}
              </div>

              {/* Main Content Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Timeline */}
                <div className="lg:col-span-8 space-y-12">
                  {itinerary?.days.map((day) => (
                    <div key={day.day} className="relative pl-12 border-l border-white/10">
                      <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-bg" />
                      <div className="mb-8">
                        <span className="text-accent font-mono text-sm tracking-widest uppercase mb-2 block">Day {day.day}</span>
                        <h3 className="text-4xl font-serif italic">{day.title}</h3>
                      </div>
                      <div className="space-y-8">
                        {day.activities.map((activity, j) => (
                          <div key={j} className="glass p-6 rounded-2xl hover:bg-white/[0.07] transition-all">
                            <div className="flex items-center gap-3 mb-4 text-accent/60 text-xs font-mono uppercase tracking-wider">
                              <Clock size={14} /> {activity.time}
                              <span className="w-1 h-1 rounded-full bg-white/20" />
                              <MapPin size={14} /> {activity.location}
                            </div>
                            <p className="text-white/80 leading-relaxed">{activity.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="glass p-8 rounded-3xl sticky top-8">
                    <h4 className="text-2xl font-serif mb-6 italic">Essential Packing</h4>
                    <ul className="space-y-4">
                      {itinerary?.packingList.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-white/60">
                          <CheckCircle2 className="text-accent w-5 h-5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-12 pt-8 border-t border-white/10">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                          <img 
                            src="https://picsum.photos/seed/guide/100/100" 
                            alt="Guide" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Elena Vance</p>
                          <p className="text-xs text-white/40">Your AI Concierge</p>
                        </div>
                      </div>
                      <p className="text-sm text-white/40 italic leading-relaxed">
                        "I've optimized this route for minimal travel time and maximum immersion. Enjoy your journey!"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/20 text-xs font-mono uppercase tracking-widest">
          <p>© 2026 Vagabond AI • All Rights Reserved</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-accent transition-colors">Contact</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
