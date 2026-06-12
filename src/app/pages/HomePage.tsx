import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { PropertiesSection } from '../components/PropertiesSection';
import { HowItWorks } from '../components/HowItWorks';
import { FAQ } from '../components/FAQ';
import { CTASection } from '../components/CTASection';
import { Footer } from '../components/Footer';
import { propertiesData } from '../data/properties';

const toCardProps = (p: typeof propertiesData[0]) => ({
  id: p.id,
  image: p.images[0],
  title: p.title,
  location: p.location,
  bedrooms: p.bedrooms,
  bathrooms: p.bathrooms,
  price: p.price,
  status: p.status,
  availableDate: p.availableDate,
});

const propertiesNearYou = propertiesData.slice(0, 9).map(toCardProps);
const propertiesInIbadan = propertiesData.slice(9).map(toCardProps);

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      <Header />

      <main>
        <Hero />

        <div className="bg-[#F7F6F3]">
          <PropertiesSection
            title="Properties near you"
            subtitle="Homes available around your area"
            properties={propertiesNearYou}
          />

          <PropertiesSection
            title="Properties in Ibadan"
            subtitle="Verified listings open in Ibadan"
            properties={propertiesInIbadan}
          />

          <HowItWorks />

          <FAQ />

          <CTASection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
