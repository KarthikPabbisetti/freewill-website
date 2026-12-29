import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Features from "./components/Features";
import PrivacyProof from "./components/PrivacyProof";
import Install from "./components/Install";
import Faq from "./components/Faq";
import ClosingCta from "./components/ClosingCta";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-night font-sans text-paper">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <PrivacyProof />
        <Install />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
