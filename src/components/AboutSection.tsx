import { testimonials } from '../data/constants';
import { Star, Quote, Award, Heart, BookOpen, GraduationCap, Users } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900" />
      
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: Image/Visual */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-1">
              <div className="w-full h-full rounded-2xl bg-dark-800 flex items-center justify-center relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary-500/30 rounded-full blur-[60px]" />
                  <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500/30 rounded-full blur-[80px]" />
                </div>
                
                {/* Center content */}
                <div className="relative z-10 text-center p-8">
                  <div className="text-6xl mb-4">🙏</div>
                  <h3 className="text-2xl font-bold text-white font-display mb-2">
                    Dr. Ramadevi A
                  </h3>
                  <p className="text-primary-400 font-medium mb-2">Ph.D. in Astrology</p>
                  <p className="text-white/60">Guiding Lives with Wisdom</p>
                </div>

                {/* Floating stats */}
                <div className="absolute top-8 right-8 glass-card p-4">
                  <div className="text-2xl font-bold gradient-text">10+</div>
                  <div className="text-xs text-white/50">Years</div>
                </div>
                <div className="absolute bottom-8 left-8 glass-card p-4">
                  <div className="text-2xl font-bold gradient-text">500+</div>
                  <div className="text-xs text-white/50">Families</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
              <GraduationCap className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-300">About Dr. Ramadevi A</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-white">Your Trusted </span>
              <span className="gradient-text">Astrology Guide</span>
            </h2>
            
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Namaste! I am Dr. Ramadevi A, a dedicated astrologer with a Ph.D. in Astrology 
                and over 10 years of experience helping people from all walks of life. At 60, 
                I bring not just academic expertise but also the wisdom that comes from decades 
                of life experience and serving hundreds of families.
              </p>
              <p>
                My journey in astrology began as a passion for understanding the cosmic patterns 
                that influence our lives. After years of rigorous study and earning my doctorate, 
                I have made it my mission to make this ancient wisdom accessible to common people 
                facing real challenges.
              </p>
              <p>
                Whether you are struggling with health concerns, relationship difficulties, 
                career confusion, financial worries, or personal dilemmas, I am here to help. 
                My consultations combine traditional Vedic astrology with practical, compassionate 
                guidance that you can apply to find clarity and solutions.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-white/80">
                <Award className="w-5 h-5 text-primary-400" />
                <span>Ph.D. in Astrology</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Heart className="w-5 h-5 text-primary-400 fill-primary-400" />
                <span>Compassionate Guidance</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <BookOpen className="w-5 h-5 text-primary-400" />
                <span>Vedic & Modern Methods</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Users className="w-5 h-5 text-primary-400" />
                <span>500+ Families Served</span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-white">Blessings from </span>
              <span className="gradient-text">Satisfied Clients</span>
            </h3>
            <p className="text-white/60">Real people, real problems, real solutions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="glass-card p-6 relative"
              >
                <Quote className="w-8 h-8 text-primary-500/30 absolute top-4 left-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4 relative z-10">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <p className="text-white/80 mb-6 relative z-10 leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-sm text-primary-400">{testimonial.sign} ♈</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
