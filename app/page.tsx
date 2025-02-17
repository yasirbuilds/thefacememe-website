import { AboutSection } from "./UI/sections/About";
import { HeroSection } from "./UI/sections/HeroSection";
import { HistorySection } from "./UI/sections/HistorySection";
import { HowToBuy } from "./UI/sections/HowToBuy";
import { MarqueeSection } from "./UI/sections/MarqueeSection";
import { TokenomicsSection } from "./UI/sections/TokenomicsSection";

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <MarqueeSection />
      <HistorySection />
      <MarqueeSection />
      <HowToBuy />
      <MarqueeSection />
      <TokenomicsSection />
      <MarqueeSection />
    </main>
  );
}
