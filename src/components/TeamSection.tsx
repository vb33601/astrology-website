import { teamMembers } from '../data/constants';
import { Users, Mail, Phone, Award, Clock, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function TeamSection() {
  const [expandedMember, setExpandedMember] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedMember(expandedMember === id ? null : id);
  };

  return (
    <section id="team" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-800" />
      
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <Users className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-primary-300">Our Team</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">The People Behind </span>
            <span className="gradient-text">Jyotish Seva</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            A dedicated team combining ancient wisdom with modern expertise to serve you better.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="glass-card p-8 group hover:border-primary-500/30 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                {/* Avatar */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-3xl flex-shrink-0`}>
                  {member.image}
                </div>
                
                {/* Name & Role */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white font-display">
                    {member.name}
                  </h3>
                  <p className="text-primary-400 text-sm font-medium">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-4 h-4 text-primary-400" />
                  <span className="text-white/60">{member.qualifications}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary-400" />
                  <span className="text-white/60">{member.experience} experience</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {member.description}
              </p>

              {/* Contact */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <a 
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-primary-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {member.email}
                </a>
                <a 
                  href={`tel:${member.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-primary-400 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {member.phone}
                </a>
              </div>

              {/* Address - Show for all members with address */}
              {member.address && (
                <div className="pt-3 mt-3 border-t border-white/10">
                  {/* Meet Button for Dr. Ramadevi */}
                  {member.id === 1 && (
                    <button
                      onClick={() => toggleExpand(member.id)}
                      className="w-full flex items-center justify-between gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors mb-3 group"
                    >
                      <span className="font-medium">
                        {expandedMember === member.id ? 'Hide Details' : 'Meet Mrs Ramadevi'}
                      </span>
                      {expandedMember === member.id ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                      )}
                    </button>
                  )}
                  
                  {/* Address Display */}
                  <div className={`transition-all duration-300 overflow-hidden ${
                    member.id === 1 
                      ? expandedMember === member.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                      : 'max-h-40 opacity-100'
                  }`}>
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                      <span className="text-white/70 leading-relaxed">
                        {member.address}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="glass-card p-6 max-w-2xl mx-auto">
            <p className="text-white/70 mb-4">
              When you submit a consultation request, all team members are notified 
              to ensure prompt attention to your concerns.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
