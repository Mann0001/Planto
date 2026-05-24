import { FeaturedProduct } from "@/components/sections/FeaturedProduct";
import { Hero } from "@/components/sections/Hero";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrendingPlants } from "@/components/sections/TrendingPlants";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import backgroundImg from "@/assets/svgs/backgroundImage/backgroundImg.jpg";

export function App() {
  return (
    <main className="min-h-screen bg-background">
      <div
        className="bg-background pb-28 md:pb-32"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(8, 24, 13, 0.2) 0%, rgba(8, 24, 13, 0.32) 64%, #182318 100%), url(${backgroundImg})`,
          backgroundPosition: "center -18rem",
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% auto",
        }}
      >
        <Navbar />
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Hero />
          <TrendingPlants />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <ProductGrid />
        <Testimonials />
        <FeaturedProduct />
      </div>
      <Footer />
    </main>
  );
}
