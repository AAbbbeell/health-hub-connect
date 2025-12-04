import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AppointmentsSection } from "@/components/AppointmentsSection";
import { RemindersSection } from "@/components/RemindersSection";
import { PatientsSection } from "@/components/PatientsSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AppointmentsSection />
        <RemindersSection />
        <PatientsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
