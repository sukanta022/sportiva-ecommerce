import HeroSection from "@/components/home/HeroSection";
import SportCategories from "@/components/home/SportCategories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoBanner from "@/components/home/PromoBanner";
import BestSellers from "@/components/home/BestSellers";
import WhySportiva from "@/components/home/WhySportiva";
import Newsletter from "@/components/home/Newsletter";
export default function Home() {
  return (
    <main>
      <HeroSection />

      <SportCategories />

      <FeaturedProducts />

      <PromoBanner />

      <BestSellers />

      <WhySportiva />

      <Newsletter />
    </main>
  );
}