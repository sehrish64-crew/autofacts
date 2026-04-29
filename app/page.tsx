import Banner from '@/components/Banner'
import WhyAutoFactsCheck from '@/components/WhyAutoRevealed'
import FeaturesGrid from '@/components/FeaturesGrid'
import Testimonials from '@/components/Testimonials'
import Support from '@/components/Support'

export default function Home() {
  return (
    <>
      <Banner />
      <FeaturesGrid />
      <Testimonials />
      <Support />
      <WhyAutoFactsCheck />
    </>
  );
}
