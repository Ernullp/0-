import { useState, useEffect } from "react";
import { Flame, Clock, ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { saleProducts, formatPrice } from "@/lib/mock-data";
import { useCart } from "@/lib/cart-context";

interface CountdownTime {
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CrazySale() {
  const [countdown, setCountdown] = useState<CountdownTime>({ hours: 5, minutes: 32, seconds: 45 });
  const { addItem } = useCart();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 5, minutes: 32, seconds: 45 }; // Reset for demo
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toLocaleString("fa-IR").padStart(2, "۰");

  return (
    <section className="container mx-auto px-3 py-4">
      <div className="bg-gradient-to-l from-fuchsia via-purple to-fuchsia-dark rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 border-b border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center animate-pulse-glow">
              <Flame className="w-7 h-7 text-gold" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2" data-testid="text-sale-title">
                فروش دیوانه‌وار
                <Badge className="bg-gold text-gray-900 text-xs">
                  تا ۷۰٪
                </Badge>
              </h2>
              <p className="text-white/80 text-sm">فقط تا پایان امروز!</p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-white/80" />
            <div className="flex items-center gap-1 font-mono" data-testid="text-countdown">
              <div className="bg-white/20 backdrop-blur rounded-lg px-2 py-1.5 text-white font-bold text-lg min-w-[36px] text-center">
                {formatNumber(countdown.hours)}
              </div>
              <span className="text-white text-lg font-bold">:</span>
              <div className="bg-white/20 backdrop-blur rounded-lg px-2 py-1.5 text-white font-bold text-lg min-w-[36px] text-center">
                {formatNumber(countdown.minutes)}
              </div>
              <span className="text-white text-lg font-bold">:</span>
              <div className="bg-white/20 backdrop-blur rounded-lg px-2 py-1.5 text-white font-bold text-lg min-w-[36px] text-center">
                {formatNumber(countdown.seconds)}
              </div>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            data-testid="button-view-all-sale"
          >
            مشاهده همه
            <ChevronLeft className="w-4 h-4 mr-1" />
          </Button>
        </div>

        {/* Product Carousel */}
        <div className="p-4">
          <ScrollArea className="w-full" dir="rtl">
            <div className="flex gap-3 pb-2">
              {saleProducts.map((product) => (
                <div
                  key={product.id}
                  className="min-w-[160px] sm:min-w-[180px] bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden group"
                  data-testid={`card-sale-product-${product.id}`}
                >
                  {/* Image */}
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <Badge className="absolute top-2 right-2 bg-fuchsia text-white text-xs">
                      {product.discount.toLocaleString("fa-IR")}٪-
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="p-3">
                    <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
                    <h3 className="text-sm font-bold text-foreground mb-2 line-clamp-1">
                      {product.title}
                    </h3>
                    <div className="flex items-center justify-between gap-1">
                      <div>
                        <p className="text-xs text-muted-foreground line-through">
                          {formatPrice(product.originalPrice)}
                        </p>
                        <p className="text-sm font-bold text-fuchsia">
                          {formatPrice(product.price)} تومان
                        </p>
                      </div>
                      <Button
                        size="icon"
                        className="w-8 h-8 rounded-full bg-fuchsia hover:bg-fuchsia-dark"
                        onClick={() => addItem({
                          id: product.id,
                          title: product.title,
                          brand: product.brand,
                          price: product.price,
                          originalPrice: product.originalPrice,
                          image: product.image,
                        })}
                        data-testid={`button-add-sale-${product.id}`}
                      >
                        <ShoppingCart className="w-4 h-4 text-white" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </div>
    </section>
  );
}
