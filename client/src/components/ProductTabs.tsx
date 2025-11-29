import { useState } from "react";
import { ChevronLeft, Sparkles, TrendingUp, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import ProductCard from "./ProductCard";
import { popularProducts, bestSellerProducts, newProducts } from "@/lib/mock-data";

const tabs = [
  { id: "popular", label: "محبوب‌ترین‌ها", icon: Sparkles, products: popularProducts },
  { id: "bestseller", label: "پرفروش‌ترین‌ها", icon: TrendingUp, products: bestSellerProducts },
  { id: "newest", label: "جدیدترین‌ها", icon: Clock, products: newProducts },
];

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("popular");

  return (
    <section className="container mx-auto px-3 py-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} dir="rtl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <TabsList className="bg-peach dark:bg-gray-800 p-1 rounded-full">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:bg-fuchsia data-[state=active]:text-white rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2"
                data-testid={`tab-${tab.id}`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <Button 
            variant="outline" 
            className="border-fuchsia text-fuchsia hover:bg-fuchsia hover:text-white"
            data-testid="button-view-all-products"
          >
            مشاهده همه محصولات
            <ChevronLeft className="w-4 h-4 mr-1" />
          </Button>
        </div>

        {/* Content */}
        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="mt-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {tab.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
