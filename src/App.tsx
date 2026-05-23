import { FeaturedProduct } from "@/components/sections/FeaturedProduct";
import { Hero } from "@/components/sections/Hero";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrendingPlants } from "@/components/sections/TrendingPlants";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#101b11]">
      <Navbar />
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <Hero />
        <TrendingPlants />
        <ProductGrid />
        <Testimonials />
        <FeaturedProduct />
      </div>
      <Footer />
    </main>
  );
}
