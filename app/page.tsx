import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Solution from "@/components/Solution";
import CaseStudies from "@/components/CaseStudies";
import WhyMe from "@/components/WhyMe";
import WhoFor from "@/components/WhoFor";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTABottom from "@/components/CTABottom";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problems />
      <Solution />
      <CaseStudies />
      <WhyMe />
      <WhoFor />
      <Testimonials />
      <FAQ />
      <CTABottom />
    </main>
  );
}
