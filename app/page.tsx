import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PainPoints } from "@/components/PainPoints";
import { HowItWorks } from "@/components/HowItWorks";
import { Advantages } from "@/components/Advantages";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Industries } from "@/components/Industries";
import { Calculator } from "@/components/Calculator";
import { ApplicationSection } from "@/components/ApplicationSection";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <PainPoints />
        <HowItWorks />
        <Advantages />
        <ComparisonTable />
        <Industries />
        <Calculator />
        <ApplicationSection />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
