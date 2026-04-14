import { Star, ChevronDown, Award, Users, BookOpen } from 'lucide-react';

export default function Hero() {
  const scrollToZodiac = () => {
    const element = document.querySelector('#zodiac');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-bg" />
      
      {/* Stars Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <Award className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-white/80">Ph.D. in Astrology • 10+ Years Experience</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
            <span className="block text-white">Find Clarity in</span>
            <span className="block gradient-text">Life's Challenges</span>
            <span className="block text-white">Through Astrology</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Dr. Ramadevi A welcomes you to her astrology consultancy — offering compassionate, 
            personalized guidance for your health, relationships, career, finances, and personal growth. 
            Let the stars illuminate your path to solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary flex items-center gap-2 text-base"
            >
              <Star className="w-5 h-5" />
              Book a Consultation
            </button>
            <button
              onClick={() => {
                const element = document.querySelector('#about');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-secondary text-base"
            >
              Meet Dr. Ramadevi
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-6 h-6 text-primary-400" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">Ph.D.</div>
              <div className="text-sm text-white/50">Doctorate in Astrology</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-primary-400" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">500+</div>
              <div className="text-sm text-white/50">Families Helped</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-primary-400" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">10+</div>
              <div className="text-sm text-white/50">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToZodiac}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/80 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
