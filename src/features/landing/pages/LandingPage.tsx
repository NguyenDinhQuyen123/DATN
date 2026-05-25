import Banner from '@/src/features/landing/components/HeroSlider';
import TrackingSearch from '@/src/features/landing/components/TrackingSearch';
import About from "../components/about";
import Countries from '../components/countries';
import Blog from '../components/blog';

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
