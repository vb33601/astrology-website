import { useState } from 'react';
import { zodiacSigns } from '../data/constants';
import { X, Sparkles } from 'lucide-react';

export default function ZodiacSection() {
  const [selectedSign, setSelectedSign] = useState<typeof zodiacSigns[0] | null>(null);

  return (
    <section id="zodiac" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900" />
      
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-primary-300">12 Signs of the Zodiac</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">Find Your </span>
            <span className="gradient-text">Sign</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Explore the characteristics, traits, and cosmic energies of each zodiac sign. 
            Click on any sign to discover more.
          </p>
        </div>

        {/* Zodiac Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {zodiacSigns.map((sign, index) => (
            <button
              key={sign.id}
              onClick={() => setSelectedSign(sign)}
              className="glass-card p-6 text-center group hover:border-primary-500/30 transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {sign.symbol}
              </div>
              <h3 className="text-lg font-semibold text-white mb-1 font-display">
                {sign.name}
              </h3>
              <p className="text-xs text-white/50">{sign.dateRange}</p>
              <div className="mt-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 text-xs text-white/70">
                <span>{sign.element}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Element Guide */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div className="glass-card p-4 text-center border-l-4 border-red-500">
            <div className="text-2xl mb-2">🔥</div>
            <h4 className="text-white font-medium mb-1">Fire Signs</h4>
            <p className="text-xs text-white/50">Aries, Leo, Sagittarius</p>
          </div>
          <div className="glass-card p-4 text-center border-l-4 border-green-500">
            <div className="text-2xl mb-2">🌍</div>
            <h4 className="text-white font-medium mb-1">Earth Signs</h4>
            <p className="text-xs text-white/50">Taurus, Virgo, Capricorn</p>
          </div>
          <div className="glass-card p-4 text-center border-l-4 border-yellow-400">
            <div className="text-2xl mb-2">💨</div>
            <h4 className="text-white font-medium mb-1">Air Signs</h4>
            <p className="text-xs text-white/50">Gemini, Libra, Aquarius</p>
          </div>
          <div className="glass-card p-4 text-center border-l-4 border-blue-500">
            <div className="text-2xl mb-2">💧</div>
            <h4 className="text-white font-medium mb-1">Water Signs</h4>
            <p className="text-xs text-white/50">Cancer, Scorpio, Pisces</p>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedSign && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/80 backdrop-blur-sm"
          onClick={() => setSelectedSign(null)}
        >
          <div 
            className="glass-card max-w-md w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSign(null)}
              className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{selectedSign.symbol}</div>
              <h3 className="text-3xl font-bold text-white font-display mb-1">
                {selectedSign.name}
              </h3>
              <p className="text-primary-400">{selectedSign.dateRange}</p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 text-sm">
                <div className="flex-1 glass-card p-3 text-center">
                  <p className="text-white/50 mb-1">Element</p>
                  <p className="text-white font-medium">{selectedSign.element}</p>
                </div>
                <div className="flex-1 glass-card p-3 text-center">
                  <p className="text-white/50 mb-1">Quality</p>
                  <p className="text-white font-medium">{selectedSign.quality}</p>
                </div>
                <div className="flex-1 glass-card p-3 text-center">
                  <p className="text-white/50 mb-1">Ruling Planet</p>
                  <p className="text-white font-medium">{selectedSign.rulingPlanet}</p>
                </div>
              </div>

              <div>
                <h4 className="text-white font-medium mb-2">Key Traits</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedSign.traits.map((trait) => (
                    <span 
                      key={trait}
                      className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-medium mb-2">Description</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  {selectedSign.description}
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedSign(null);
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full btn-primary mt-4"
              >
                Get a Personal Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
