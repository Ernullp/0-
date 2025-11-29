import { useState } from "react";
import { Search, ShoppingCart, User, Menu, X, Heart, Phone, Truck, Sparkles, Droplet, Wind, Flower2, Leaf, Eye, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { categories } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Droplet,
  Heart,
  Wind,
  Flower2,
  Leaf,
  Eye,
  Palette,
};

interface HeaderProps {
  onCartClick?: () => void;
}

export default function Header({ onCartClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();

  const handleCartClick = () => {
    if (onCartClick) {
      onCartClick();
    } else {
      setIsOpen(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Marketing Banner */}
      <div className="bg-gradient-to-l from-fuchsia via-purple to-fuchsia-dark text-white py-1.5 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          <span className="mx-8 text-sm font-medium flex items-center gap-2">
            <Truck className="w-4 h-4" />
            ارسال رایگان برای خریدهای بالای ۵۰۰ هزار تومان
          </span>
          <span className="mx-8 text-sm font-medium flex items-center gap-2">
            <Phone className="w-4 h-4" />
            پشتیبانی ۲۴ ساعته: ۰۲۱-۱۲۳۴۵۶۷۸
          </span>
          <span className="mx-8 text-sm font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            تخفیف ویژه عید تا ۷۰٪
          </span>
          <span className="mx-8 text-sm font-medium flex items-center gap-2">
            <Truck className="w-4 h-4" />
            ارسال رایگان برای خریدهای بالای ۵۰۰ هزار تومان
          </span>
          <span className="mx-8 text-sm font-medium flex items-center gap-2">
            <Phone className="w-4 h-4" />
            پشتیبانی ۲۴ ساعته: ۰۲۱-۱۲۳۴۵۶۷۸
          </span>
          <span className="mx-8 text-sm font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            تخفیف ویژه عید تا ۷۰٪
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white dark:bg-gray-900 shadow-md border-b border-peach-dark dark:border-gray-800">
        <div className="container mx-auto px-3 py-3">
          <div className="flex items-center justify-between gap-3">
            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 p-0">
                <div className="p-4 bg-gradient-to-l from-fuchsia to-purple text-white">
                  <h2 className="text-xl font-bold">درمارخ</h2>
                  <p className="text-sm opacity-90">فروشگاه لوازم آرایشی</p>
                </div>
                <nav className="p-4 space-y-2">
                  {categories.map((cat) => {
                    const Icon = iconMap[cat.icon];
                    return (
                      <button
                        key={cat.id}
                        className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-peach dark:hover:bg-gray-800 transition-colors text-right"
                        data-testid={`link-category-mobile-${cat.id}`}
                      >
                        <Icon className="w-5 h-5 text-fuchsia" />
                        <span className="font-medium">{cat.name}</span>
                      </button>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia to-purple flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-black text-fuchsia" data-testid="text-logo">درمارخ</h1>
                <p className="text-[10px] text-muted-foreground -mt-1">فروشگاه زیبایی</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-4">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="جستجو در هزاران محصول آرایشی..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-4 pl-10 py-2 rounded-full border-2 border-peach focus:border-fuchsia bg-peach-light dark:bg-gray-800 dark:border-gray-700"
                  data-testid="input-search"
                />
                <Button 
                  size="icon" 
                  className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-fuchsia hover:bg-fuchsia-dark w-8 h-8"
                  data-testid="button-search"
                >
                  <Search className="w-4 h-4 text-white" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="hidden sm:flex" data-testid="button-favorites">
                <Heart className="w-5 h-5 text-fuchsia" />
              </Button>
              <Button variant="ghost" size="icon" className="hidden sm:flex" data-testid="button-account">
                <User className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={handleCartClick}
                data-testid="button-cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <Badge 
                    className="absolute -top-1 -left-1 w-5 h-5 p-0 flex items-center justify-center bg-fuchsia text-white text-xs animate-bounce-in"
                    data-testid="badge-cart-count"
                  >
                    {totalItems > 9 ? "۹+" : totalItems.toLocaleString("fa-IR")}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="bg-peach-light dark:bg-gray-800 border-b border-peach dark:border-gray-700 overflow-x-auto scrollbar-hide">
        <div className="container mx-auto px-3">
          <nav className="flex items-center gap-1 py-2">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon];
              return (
                <button
                  key={cat.id}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-900 hover:bg-fuchsia hover:text-white transition-all duration-200 whitespace-nowrap text-sm font-medium shadow-sm hover:shadow-md"
                  data-testid={`link-category-${cat.id}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
