"use client";

import Background from "@/components/Background";
import HeroSection from "@/components/HeroSection";
import TalkingSection from "@/components/TalkingSection";
import TrustSection from "@/components/TrustSection";
import ListeningSection from "@/components/ListeningSection";
import StaySection from "@/components/StaySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-purple-200 selection:text-purple-900">
      <Background />
      
      <HeroSection />
      
      <div className="space-y-0">
        <TalkingSection />
        <TrustSection />
        <ListeningSection />
      </div>

      <StaySection />
      
      <Footer />
    </main>
  );
}
