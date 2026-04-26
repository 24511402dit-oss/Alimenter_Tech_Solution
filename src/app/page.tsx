import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { WhyUs } from '@/components/WhyUs';
import { CaseStudies } from '@/components/CaseStudies';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <Services />
      <WhyUs />
      <CaseStudies />
    </main>
  );
}
