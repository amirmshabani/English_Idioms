import Hero from '../components/Hero';
import CategoryCards from '../components/CategoryCards';
import PopularIdioms from '../components/PopularIdioms';

// Home page: intro banner, category tiles, then popular idioms.
export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryCards />
      <PopularIdioms />
    </>
  );
}
