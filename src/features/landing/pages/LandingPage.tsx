import Banner from '@/src/features/landing/components/HeroSlider';
import TrackingSearch from '@/src/features/landing/components/TrackingSearch';
import About from "@/src/features/landing/components/About";
import Countries from '@/src/features/landing/components/Countries';
import Blog from '@/src/features/landing/components/Blog';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Banner />
      <TrackingSearch />
      <About />
      <Countries />
      <Blog />
    </main>
  );
}
