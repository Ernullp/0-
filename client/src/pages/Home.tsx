import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StoryCircles from "@/components/StoryCircles";
import FeatureBanner from "@/components/FeatureBanner";
import CrazySale from "@/components/CrazySale";
import ProductTabs from "@/components/ProductTabs";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-peach-light dark:bg-gray-950">
      <Header />
      <main>
        <HeroSection />
        <StoryCircles />
        <FeatureBanner />
        <CrazySale />
        <ProductTabs />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
