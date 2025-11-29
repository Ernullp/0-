import ProductTabs from "../ProductTabs";
import { CartProvider } from "@/lib/cart-context";

export default function ProductTabsExample() {
  return (
    <CartProvider>
      <ProductTabs />
    </CartProvider>
  );
}
