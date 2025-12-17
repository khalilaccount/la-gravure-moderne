// Dans votre page.tsx

import HeroSection from "../components/home/Hero";
import CategorySection from "../components/home/CategorySection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularProductsSlider from "@/components/home/PopularProductsSlider";
import WorkShopGallery from "@/components/home/WorkShopGallery";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950">
      <main className="pt-16">
        <HeroSection />
        <CategorySection />
        <WhyChooseUs />
        <PopularProductsSlider />
        <WorkShopGallery />
        <CTASection />
        {/* Autres sections... */}
      </main>
    </div>
  );
}
