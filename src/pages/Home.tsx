import Header from '../components/Header';
import Hero from '../components/Hero';
import ZodiacSection from '../components/ZodiacSection';
import ServicesSection from '../components/ServicesSection';
import AboutSection from '../components/AboutSection';
import TeamSection from '../components/TeamSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-900">
      <Header />
      <main>
        <Hero />
        <ZodiacSection />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
