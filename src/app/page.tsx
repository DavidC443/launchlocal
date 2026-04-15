import { Features } from "@/components/features";
import { GeneratorSection } from "@/components/generator-section";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <GeneratorSection />
    </main>
  );
}
