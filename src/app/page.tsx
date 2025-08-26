import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import CollectionLinks from '@/components/CollectionLinks';

export default function Home() {
  return (
    <div className="space-y-16">
      <Hero />
      <CollectionLinks />
      <FeaturedProducts />
    </div>
  );
}
