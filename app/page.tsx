import Hero from "@/components/Hero";
import TrustFeatures from "@/components/TrustFeatures";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import PromoBanner from "@/components/PromoBanner";
import BrandPartners from "@/components/BrandPartners";
import Newsletter from "@/components/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustFeatures />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoBanner />
      <BrandPartners />
      <Newsletter />
    </>
  );
}
