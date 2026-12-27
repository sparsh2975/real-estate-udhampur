import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LocationSection from "@/components/LocationSection";
import MapSection from "@/components/MapSection";
import Navbar from "@/components/Navbar";
import PropertiesSection from "@/components/PropertiesSection";
import ScrollProgress from "@/components/ScrollProgress";
import VisionSection from "@/components/VisionSection";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <VisionSection />
      <PropertiesSection />
      <MapSection />
      <LocationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
