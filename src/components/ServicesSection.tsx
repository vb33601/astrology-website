import { services } from '../data/constants';
import { Sparkles, Sun, Heart, Briefcase, Calendar, Star, ArrowRight, HelpCircle } from 'lucide-react';

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Sparkles,
  Sun,
  Heart,
  Briefcase,
  Calendar,
  Star,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-800" />
      
      {/* Gradient accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <HelpCircle className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-primary-300">Consultation Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">Solutions for Life's </span>
            <span className="gradient-text">Challenges</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Every problem has a solution. Through Vedic astrology, I help you find clarity 
            and remedies for health, relationships, career, finances, and personal growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Star;
            return (
              <div
                key={service.id}
                className="glass-card p-8 group hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-700/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-7 h-7 text-primary-400" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 font-display">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-primary-400">{service.price}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/50">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {service.duration}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => {
                    const element = document.querySelector('#contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full mt-6 btn-secondary flex items-center justify-center gap-2 group/btn"
                >
                  Book Now
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="glass-card p-8 md:p-12 max-w-3xl mx-auto relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/20 rounded-full blur-[100px]" />
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-display">
                Not sure what kind of help you need?
              </h3>
              <p className="text-white/60 mb-8">
                Every problem is unique. Share your concerns with me and I will suggest 
                the right consultation approach. First-time callers receive a 10-minute 
                introductory session at no charge.
              </p>
              <button
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                Book Free Introductory Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
