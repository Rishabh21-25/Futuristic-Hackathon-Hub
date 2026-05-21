

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatIsHackathon from "./components/WhatIsHackathon";
import WhyParticipate from "./components/WhyParticipate";
import HowToParticipate from "./components/HowToParticipate";
import Challenges from "./components/Challenges";
import Schedule from "./components/Schedule";
import Rewards from "./components/Rewards";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg-dark text-gray-100 flex flex-col antialiased">
      {/* 1. Header/Navigation Bar */}
      <Header />

      {/* Main Sections wrapped in chronological layout */}
      <main className="flex-1 w-full flex flex-col">
        {/* 2. Intense Cosmic Landing Hero */}
        <Hero />

        {/* 3. About & Eligibility Cards */}
        <About />

        {/* 4. What Is The Hackathon Collage Grid */}
        <WhatIsHackathon />

        {/* 5. Why Participate concentric astronaut orbits */}
        <WhyParticipate />

        {/* 6. Step-by-Step interactive index labels */}
        <HowToParticipate />

        {/* 7. Challenges vertical columns registry */}
        <Challenges />

        {/* 8. Fully Draggable timeline schedule track */}
        <Schedule />

        {/* 9. Core awards benefits double column */}
        <Rewards />

        {/* 10. Expanding questions Accordion list */}
        <FAQ />
      </main>

      {/* 11. Footer holding glossy black 3D wave and signups */}
      <Footer />
    </div>
  );
}
