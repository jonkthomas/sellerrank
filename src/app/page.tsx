import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Credibility } from "@/components/sections/Credibility";
import { BSRTracker } from "@/components/sections/BSRTracker";
import { RevenueCharts } from "@/components/sections/RevenueCharts";
import { Features } from "@/components/sections/Features";
import { ListingPreview } from "@/components/sections/ListingPreview";
import { KeywordTools } from "@/components/sections/KeywordTools";
import { SocialProof } from "@/components/sections/SocialProof";
import { Fascinations } from "@/components/sections/Fascinations";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative" style={{ background: "#0a0a0a" }}>
      <Navigation />
      {/* Section 1: Hero */}
      <Hero />
      {/* Section 2: Product Ranking Visualization */}
      <BSRTracker />
      {/* Section 3: Sales Growth Charts */}
      <RevenueCharts />
      {/* Section 4: Features - Tool Preview Grid */}
      <Features />
      {/* Section 5: Listing Optimization Preview */}
      <ListingPreview />
      {/* Section 6: Keyword/Listing Tools Preview */}
      <KeywordTools />
      {/* Social Proof */}
      <SocialProof />
      {/* Credibility */}
      <Credibility />
      {/* Fascinations */}
      <Fascinations />
      {/* Pricing */}
      <Pricing />
      {/* FAQ */}
      <FAQ />
      {/* Final CTA */}
      <FinalCTA />
      {/* Footer */}
      <Footer />
    </main>
  );
}
