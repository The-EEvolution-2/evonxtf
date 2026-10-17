import { Metadata } from "next";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { AboutHero } from "@/features/about/components/AboutHero";
import { AboutValues } from "@/features/about/components/AboutValues";
import { GlowingContactBox } from "@/features/contact/components/GlowingContactBox";
import { AuthModal } from "@/features/auth/components/AuthModal";

export const metadata: Metadata = {
  title: "About Us - EEVOLUTION 2.0",
  description: "Learn about EEvolution, our mission to democratize electrical engineering curricula, labs, and GATE masteries.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100 flex flex-col justify-between selection:bg-purple-600 selection:text-white">
      <AmbientBackground />
      <Navbar />

      <main className="relative z-20 flex-1">
        <AboutHero />
        <AboutValues />
        <GlowingContactBox />
      </main>

      <Footer />
      <AuthModal />
    </div>
  );
}
