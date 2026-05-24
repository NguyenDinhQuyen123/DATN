import Banner from '@/src/features/landing/components/HeroSlider';
import TrackingSearch from '@/src/features/landing/components/TrackingSearch';
import About from '@/src/features/landing/components/about';
import Blog from '@/src/features/landing/components/blog';
import Countries from '@/src/features/landing/components/countries';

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
