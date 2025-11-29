import CrazySale from "../CrazySale";
import { CartProvider } from "@/lib/cart-context";

export default function CrazySaleExample() {
  return (
    <CartProvider>
      <CrazySale />
    </CartProvider>
  );
}
