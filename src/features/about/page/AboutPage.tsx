import AboutHero from "../components/AboutHero";
import AboutContent from "../components/AboutContent";
import AboutFeatures from "../components/AboutFeatures";
import AboutStats from "../components/AboutStats";

export default function AboutPage() {
  return (
    <main className="bg-[#f5f6fa]">
      <AboutHero />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className=" lg:grid-cols-2">
          <AboutContent />
         
        </div >
        <div className =" mt-10">
         <AboutFeatures />
         </div>
      </section>

      <AboutStats />
    </main>
  );
}