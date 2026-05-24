import Banner from '@/src/features/landing/components/HeroSlider';
import TrackingSearch from '@/src/features/landing/components/TrackingSearch';
import About from '@/src/features/landing/components/About';
import Blog from '@/src/features/landing/components/Blog';
import Countries from '@/src/features/landing/components/Countries';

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
