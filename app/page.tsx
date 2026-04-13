import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Architecture from "@/components/sections/Architecture";
import WasteScanner from "@/components/sections/WasteScanner";
import ResourceMarketplace from "@/components/sections/ResourceMarketplace";
import FoodWasteTracker from "@/components/sections/FoodWasteTracker";
import SupplyChain from "@/components/sections/SupplyChain";
import Impact from "@/components/sections/Impact";
import TechStack from "@/components/sections/TechStack";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main id="main-content">
        <Hero />
        <Problem />
        <Architecture />
        <WasteScanner />
        <ResourceMarketplace />
        <FoodWasteTracker />
        <SupplyChain />
        <Impact />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
