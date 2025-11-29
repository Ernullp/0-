import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { type Product, formatPrice } from "@/lib/mock-data";
import { useCart } from "@/lib/cart-context";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
    });
  };

  return (
    <Card 
      className="group overflow-hidden hover-elevate cursor-pointer bg-white dark:bg-gray-900"
      data-testid={`card-product-${product.id}`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {product.badge && (
            <Badge className="bg-fuchsia text-white text-xs shadow-md">
              {product.badge}
            </Badge>
          )}
          {product.isNew && (
            <Badge className="bg-purple text-white text-xs shadow-md">
              جدید
            </Badge>
          )}
        </div>

        {/* Discount Badge */}
        <div className="absolute top-2 left-2">
          <Badge className="bg-gold text-gray-900 text-xs font-bold shadow-md">
            {product.discount.toLocaleString("fa-IR")}٪-
          </Badge>
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="secondary"
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-md"
            data-testid={`button-favorite-${product.id}`}
          >
            <Heart className="w-4 h-4 text-fuchsia" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        {/* Brand */}
        <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>

        {/* Title */}
        <h3 className="text-sm font-bold text-foreground mb-2 line-clamp-2 min-h-[2.5rem]">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? "text-gold fill-gold"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount.toLocaleString("fa-IR")})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)} تومان
            </p>
            <p className="text-sm font-bold text-fuchsia" data-testid={`text-price-${product.id}`}>
              {formatPrice(product.price)} تومان
            </p>
          </div>
          <Button
            size="sm"
            className="bg-fuchsia hover:bg-fuchsia-dark text-white rounded-full px-3"
            onClick={handleAddToCart}
            data-testid={`button-add-cart-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4 ml-1" />
            افزودن
          </Button>
        </div>

        {/* Stock Status */}
        {product.inStock ? (
          <div className="flex items-center gap-1 mt-2">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span className="text-xs text-success">موجود در انبار</span>
          </div>
        ) : (
          <div className="flex items-center gap-1 mt-2">
            <div className="w-2 h-2 rounded-full bg-destructive" />
            <span className="text-xs text-destructive">ناموجود</span>
          </div>
        )}
      </div>
    </Card>
  );
}
