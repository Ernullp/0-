import ProductCard from "../ProductCard";
import { CartProvider } from "@/lib/cart-context";
import { popularProducts } from "@/lib/mock-data";

export default function ProductCardExample() {
  return (
    <CartProvider>
      <div className="p-4 max-w-[250px]">
        <ProductCard product={popularProducts[0]} />
      </div>
    </CartProvider>
  );
}
