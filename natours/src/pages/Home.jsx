import Hero from '../Components/tours/Hero';
import FeaturedTours from '../Components/tours/FeaturedTours';
import About from '../Components/home/About';
import Stats from '../Components/home/Stats';
import Testimonials from '../Components/home/Testimonials';
import Newsletter from '../Components/layout/Newsletter';

function Home() {
  return (
    <>
      <Hero
        image="/img/hero.jpg"
        tag="Adventure Awaits"
        title="The Adventure Of A Lifetime"
        description="Discover breathtaking destinations and unforgettable journeys."
      >
        <button className="bg-tertiary hover:bg-tertiary/80 mt-10 rounded-full px-8 py-3 text-lg font-semibold transition">
          Discover Tours
        </button>
      </Hero>
      <FeaturedTours />
      <About />
      <Stats />
      <Testimonials />
      <Newsletter />
    </>
  );
}

export default Home;
