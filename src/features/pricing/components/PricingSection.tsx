import { NormalPlanCard } from "./NormalPlanCard";
import { PremiumPlanCard } from "./PremiumPlanCard";

export function PricingSection() {
  return (
    <section id="pricing" className="relative z-20 max-w-7xl mx-auto px-6 mb-32">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
          Transparent Membership
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-2">
          Choose Your Subscription
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base mt-2">
          No hidden charges. Tailored specifically for undergraduate students and competitive GATE aspirants.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <NormalPlanCard />
        <PremiumPlanCard />
      </div>
    </section>
  );
}
