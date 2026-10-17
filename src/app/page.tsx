"use client";

import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { HeroSection } from "@/features/home/components/HeroSection";
import { PhotoGallerySection } from "@/features/gallery/components/PhotoGallerySection";
import { CurriculumSection } from "@/features/curriculum/components/CurriculumSection";
import { PricingSection } from "@/features/pricing/components/PricingSection";
import { ReviewsSection } from "@/features/reviews/components/ReviewsSection";
import { GlowingContactBox } from "@/features/contact/components/GlowingContactBox";
import { InteractiveBrandGlow } from "@/features/home/components/InteractiveBrandGlow";
import { ModulePreviewModal } from "@/features/curriculum/components/ModulePreviewModal";
import { AuthModal } from "@/features/auth/components/AuthModal";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-purple-600 selection:text-white">
      <AmbientBackground />
      <Navbar />

      <main>
        <HeroSection />
        <PhotoGallerySection />
        <CurriculumSection />
        <PricingSection />
        <ReviewsSection />
        <GlowingContactBox />
        <InteractiveBrandGlow />
      </main>

      <Footer />
      <ModulePreviewModal />
      <AuthModal />
    </div>
  );
}
