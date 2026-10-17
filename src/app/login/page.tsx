import { Metadata } from "next";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Login - EEVOLUTION 2.0",
  description: "Sign in to access your electrical engineering curriculum, GATE formulas, and lab simulators.",
};

export default function LoginPage() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100 flex flex-col justify-between selection:bg-purple-600 selection:text-white">
      <AmbientBackground />
      <Navbar />

      <main className="relative z-20 flex-1 flex items-center justify-center px-6 py-12 sm:py-20">
        <LoginForm />
      </main>

      <Footer />
    </div>
  );
}
