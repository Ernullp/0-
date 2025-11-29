import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroSlides, campaigns } from "@/lib/mock-data";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="container mx-auto px-3 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        {/* Main Slideshow - 60% */}
        <div className="lg:col-span-3 relative rounded-2xl overflow-hidden shadow-xl group h-[280px] sm:h-[350px] lg:h-[380px]">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-l ${slide.gradient} opacity-70`} />
              <div className="absolute inset-0 flex flex-col justify-center items-start p-6 sm:p-10 text-white">
                <h2 className="text-2xl sm:text-4xl font-black mb-2 drop-shadow-lg" data-testid={`text-hero-title-${slide.id}`}>
                  {slide.title}
                </h2>
                <p className="text-base sm:text-xl mb-4 opacity-90 drop-shadow" data-testid={`text-hero-subtitle-${slide.id}`}>
                  {slide.subtitle}
                </p>
                <Button 
                  className="bg-white text-fuchsia hover:bg-peach-light font-bold shadow-lg"
                  data-testid={`button-hero-cta-${slide.id}`}
                >
                  {slide.buttonText}
                </Button>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            data-testid="button-hero-prev"
          >
            <ChevronRight className="w-6 h-6 text-fuchsia" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            data-testid="button-hero-next"
          >
            <ChevronLeft className="w-6 h-6 text-fuchsia" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-white w-6"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                data-testid={`button-hero-dot-${index}`}
              />
            ))}
          </div>
        </div>

        {/* Campaign Banners - 40% */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="relative rounded-2xl overflow-hidden shadow-lg h-[120px] sm:h-[140px] lg:flex-1 group cursor-pointer hover-elevate"
              data-testid={`card-campaign-${campaign.id}`}
            >
              <img
                src={campaign.image}
                alt={campaign.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-l ${campaign.gradient} opacity-60`} />
              <div className="absolute inset-0 flex items-center justify-start p-5">
                <div>
                  <h3 className="text-white text-lg sm:text-xl font-bold drop-shadow-lg">
                    {campaign.title}
                  </h3>
                  <span className="text-white/90 text-sm">مشاهده محصولات</span>
                </div>
              </div>
            </div>
          ))}

          {/* Extra mini banner */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg h-[80px] lg:h-auto lg:flex-1 bg-gradient-to-l from-gold to-gold-dark cursor-pointer hover-elevate">
            <div className="absolute inset-0 flex items-center justify-between p-4">
              <div>
                <h3 className="text-gray-900 text-base sm:text-lg font-bold">کد تخفیف ویژه</h3>
                <p className="text-gray-800 text-sm">۲۰٪ تخفیف اولین خرید</p>
              </div>
              <div className="bg-white/90 px-3 py-1.5 rounded-lg shadow">
                <span className="font-mono font-bold text-fuchsia">DERMA20</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
