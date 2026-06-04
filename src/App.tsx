import DeliveryForm from "./components/DeliveryForm";
import DroneSelector from "./components/DroneSelector";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import OrderTimeline from "./components/OrderTimeline";
import PricingSection from "./components/PricingSection";
import RoutePreview from "./components/RoutePreview";

export default function App() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <DeliveryForm />
        <RoutePreview />
        <DroneSelector />
        <FeaturesSection />
        <PricingSection />
        <OrderTimeline />
      </main>
      <Footer />
    </div>
  );
}
