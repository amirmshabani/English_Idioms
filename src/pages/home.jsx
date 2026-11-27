import { Header } from '../components/Header';
import Hero from '../sections/Hero';
import Business from '../sections/Business';
import DailyLife from '../sections/DailyLife';
import Travel from '../sections/Travel';
import Lovely from '../sections/Lovely';

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Business />
      <DailyLife />
      <Travel />
      <Lovely />
    </>
  );
}
