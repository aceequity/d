import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { EstimateFormSection } from './components/EstimateFormSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');

  const scrollToEstimate = () => {
    const target = document.getElementById('estimate');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToEstimate();
  };

  const handleSelectCity = (cityName: string) => {
    setSelectedCity(cityName);
    scrollToEstimate();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyUsSection />
        <ReviewsSection />
        <ServiceAreasSection onSelectCity={handleSelectCity} />
        <EstimateFormSection
          preselectedService={selectedService}
          preselectedCity={selectedCity}
        />
      </main>
      <Footer />
    </div>
  );
}
