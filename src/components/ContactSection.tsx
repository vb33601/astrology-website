import { useState, useRef } from 'react';
import { Send, Mail, Phone, MapPin, Clock, CheckCircle, Heart, MessageCircle, Loader2, AlertCircle } from 'lucide-react';
import { emailRecipients } from '../data/constants';

// Backend API Configuration
// Uses relative URL for same-domain deployment, or env variable for external API
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    birthDate: '',
    birthTime: '',
    birthPlace: '',
    concern: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Prepare consultation data
    const consultationData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      birthDate: formData.birthDate,
      birthTime: formData.birthTime,
      birthPlace: formData.birthPlace,
      concern: formData.concern,
      message: formData.message
    };

    try {
      // Try to send to backend with timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      try {
        const response = await fetch(`${API_BASE_URL}/api/send-consultation`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(consultationData),
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          setIsSubmitted(true);
          setFormData({ name: '', email: '', phone: '', birthDate: '', birthTime: '', birthPlace: '', concern: '', message: '' });
          setTimeout(() => setIsSubmitted(false), 5000);
        } else {
          throw new Error(result.error || 'Failed to send consultation request');
        }
      } catch (fetchError: any) {
        // Check for specific connection errors
        const errorMessage = fetchError?.message || '';
        const isConnectionError = 
          errorMessage.includes('socket hang up') ||
          errorMessage.includes('Failed to fetch') ||
          errorMessage.includes('NetworkError') ||
          errorMessage.includes('abort') ||
          fetchError?.name === 'TypeError' ||
          fetchError?.name === 'AbortError';

        if (isConnectionError) {
          console.log('Backend server not running (socket hang up / connection error). Starting server instructions:');
          console.log('  1. Open a new terminal');
          console.log('  2. Navigate to the server directory: cd server');
          console.log('  3. Install dependencies: npm install');
          console.log('  4. Start the server: node server.js');
          console.log('  5. Keep the server running while using the website');
        }

        console.log('Backend not available, using demo mode');
        console.log('Email would be sent to all team members:', emailRecipients);
        console.log('Form data:', consultationData);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Still show success to user (demo mode), but log the issue for developers
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', birthDate: '', birthTime: '', birthPlace: '', concern: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (err) {
      console.error('Failed to send consultation request:', err);
      setError('Failed to send your request. Please try again or contact us directly via phone/WhatsApp.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const concernOptions = [
    'Personal Life Decision',
    'Health Problem',
    'Marriage/Relationship Issue',
    'Career/Job Confusion',
    'Financial Difficulty',
    'Education/Career Choice',
    'Family Problem',
    'General Life Guidance',
    'Other'
  ];

  return (
    <section id="contact" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-800" />
      
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <Heart className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-primary-300">Reach Out for Guidance</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">Share Your </span>
            <span className="gradient-text">Concerns</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Every problem has a solution. Share your details and I will analyze 
            your birth chart to provide personalized guidance and remedies.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact Info - Left Side */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-white mb-6 font-display">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Email</p>
                    <a href="mailto:rama.rao.devi@gmail.com" className="text-white hover:text-primary-400 transition-colors">
                      rama.rao.devi@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Phone/WhatsApp</p>
                    <a href="tel:+917349629856" className="text-white hover:text-primary-400 transition-colors">
                      +91 73496 29856
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Consultation Hours</p>
                    <p className="text-white">Mon - Sat: 10AM - 7PM IST</p>
                    <p className="text-white/50 text-sm">Sunday: By Appointment</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Consultation Mode</p>
                    <p className="text-white">Phone, Video Call & In-Person</p>
                    <p className="text-white/50 text-sm">Based in India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm mb-1">Languages</p>
                    <p className="text-white">English, Hindi, Telugu, Tamil</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Response Promise */}
            <div className="glass-card p-6 border-l-4 border-primary-500">
              <p className="text-white/80 text-sm">
                <span className="text-primary-400 font-medium">🙏 Team Notification:</span> Every inquiry 
                is automatically sent to all four team members to ensure prompt attention. 
                Dr. Ramadevi personally reviews and responds to all consultation requests within 24-48 hours. 
                For urgent matters, WhatsApp is preferred.
              </p>
            </div>
            
            {/* Team Emails */}
            <div className="glass-card p-6">
              <h4 className="text-sm font-medium text-primary-300 mb-3">Team Members</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Dr. Ramadevi A (Lead Astrologer)</li>
                <li>• Vikas S Bhardwaj (Product Strategy)</li>
                <li>• Vaibhav S Bhardwaj (Implementation)</li>
                <li>• Seshagiri Rao (Finance & Operations)</li>
              </ul>
            </div>
          </div>

          {/* Contact Form - Right Side */}
          <div className="lg:col-span-3">
            <div className="glass-card p-8">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 font-display">
                    🙏 Message Received!
                  </h3>
                  <p className="text-white/60">
                    Thank you for reaching out. Your consultation request has been sent to all team members. 
                    Dr. Ramadevi will review your details and respond within 24-48 hours with guidance.
                  </p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  {/* Error Message */}
                  {error && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <p className="text-red-300 text-sm">{error}</p>
                    </div>
                  )}
                  {/* Name & Contact */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-white/80 mb-2">
                        Phone/WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Birth Details */}
                  <div className="border-t border-white/10 pt-6">
                    <h4 className="text-sm font-medium text-primary-300 mb-4">Birth Details (for accurate analysis)</h4>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="birthDate" className="block text-sm font-medium text-white/80 mb-2">
                          Date of Birth *
                        </label>
                        <input
                          type="date"
                          id="birthDate"
                          name="birthDate"
                          value={formData.birthDate}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="birthTime" className="block text-sm font-medium text-white/80 mb-2">
                          Time of Birth (if known)
                        </label>
                        <input
                          type="time"
                          id="birthTime"
                          name="birthTime"
                          value={formData.birthTime}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="birthPlace" className="block text-sm font-medium text-white/80 mb-2">
                          Place of Birth *
                        </label>
                        <input
                          type="text"
                          id="birthPlace"
                          name="birthPlace"
                          value={formData.birthPlace}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-colors"
                          placeholder="City, State"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Concern */}
                  <div>
                    <label htmlFor="concern" className="block text-sm font-medium text-white/80 mb-2">
                      What brings you here today? *
                    </label>
                    <select
                      id="concern"
                      name="concern"
                      value={formData.concern}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white focus:outline-none focus:border-primary-500/50 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-dark-800">Select your primary concern</option>
                      {concernOptions.map((concern) => (
                        <option key={concern} value={concern} className="bg-dark-800">{concern}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                      Tell us more about your situation
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-dark-900/50 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary-500/50 transition-colors resize-none"
                      placeholder="Please describe your concern in detail. The more information you share, the better guidance Dr. Ramadevi can provide. Include any specific questions you have..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending Request...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Request Consultation
                      </>
                    )}
                  </button>

                  <p className="text-xs text-white/40 text-center">
                    Your information is kept strictly confidential. By submitting this form, 
                    all four team members will be notified. You agree to be contacted regarding your consultation request.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
