import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import CartDrawer from "../CartDrawer";
import { CartProvider, useCart } from "@/lib/cart-context";
import { popularProducts } from "@/lib/mock-data";

function CartDemo() {
  const { addItem, setIsOpen, totalItems } = useCart();

  const handleAddSampleItems = () => {
    addItem({
      id: popularProducts[0].id,
      title: popularProducts[0].title,
      brand: popularProducts[0].brand,
      price: popularProducts[0].price,
      originalPrice: popularProducts[0].originalPrice,
      image: popularProducts[0].image,
    });
    addItem({
      id: popularProducts[1].id,
      title: popularProducts[1].title,
      brand: popularProducts[1].brand,
      price: popularProducts[1].price,
      originalPrice: popularProducts[1].originalPrice,
      image: popularProducts[1].image,
    });
  };

  return (
    <div className="p-4 flex flex-col gap-4 items-center">
      <Button onClick={handleAddSampleItems} className="bg-fuchsia hover:bg-fuchsia-dark">
        افزودن نمونه محصول
      </Button>
      <Button onClick={() => setIsOpen(true)} variant="outline">
        <ShoppingCart className="w-4 h-4 ml-2" />
        مشاهده سبد خرید ({totalItems})
      </Button>
      <CartDrawer />
    </div>
  );
}

export default function CartDrawerExample() {
  return (
    <CartProvider>
      <CartDemo />
    </CartProvider>
  );
}
