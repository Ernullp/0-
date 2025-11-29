import { ShoppingCart, X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/mock-data";

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice, isOpen, setIsOpen } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="left" className="w-full sm:w-96 p-0 flex flex-col">
        {/* Header */}
        <SheetHeader className="p-4 bg-gradient-to-l from-fuchsia to-purple text-white">
          <SheetTitle className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <span>سبد خرید</span>
              {totalItems > 0 && (
                <Badge className="bg-white/20 text-white">
                  {totalItems.toLocaleString("fa-IR")} کالا
                </Badge>
              )}
            </div>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 rounded-full bg-peach-light dark:bg-gray-800 flex items-center justify-center mb-4">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">سبد خرید شما خالی است</h3>
            <p className="text-sm text-muted-foreground mb-4">
              محصولات مورد علاقه خود را به سبد خرید اضافه کنید
            </p>
            <Button 
              onClick={() => setIsOpen(false)}
              className="bg-fuchsia hover:bg-fuchsia-dark"
              data-testid="button-continue-shopping"
            >
              ادامه خرید
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 bg-card rounded-xl border border-card-border"
                    data-testid={`cart-item-${item.id}`}
                  >
                    {/* Image */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground">{item.brand}</p>
                      <h4 className="text-sm font-bold text-foreground line-clamp-2 mb-1">
                        {item.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-fuchsia">
                          {formatPrice(item.price * item.quantity)} تومان
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 bg-peach-light dark:bg-gray-800 rounded-full p-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="w-7 h-7 rounded-full hover:bg-fuchsia hover:text-white"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            data-testid={`button-increase-${item.id}`}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                          <span className="w-6 text-center font-bold text-sm">
                            {item.quantity.toLocaleString("fa-IR")}
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="w-7 h-7 rounded-full hover:bg-fuchsia hover:text-white"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                        </div>

                        <Button
                          size="icon"
                          variant="ghost"
                          className="w-7 h-7 text-destructive hover:bg-destructive/10"
                          onClick={() => removeItem(item.id)}
                          data-testid={`button-remove-${item.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <Separator />

            {/* Footer */}
            <div className="p-4 space-y-4 bg-card">
              {/* Summary */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">جمع سبد خرید:</span>
                  <span className="font-medium">{formatPrice(totalPrice)} تومان</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">هزینه ارسال:</span>
                  <span className="text-success font-medium">رایگان</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="font-bold">مبلغ قابل پرداخت:</span>
                  <span className="text-lg font-bold text-fuchsia" data-testid="text-total-price">
                    {formatPrice(totalPrice)} تومان
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                  data-testid="button-clear-cart"
                >
                  <Trash2 className="w-4 h-4 ml-1" />
                  پاک کردن
                </Button>
                <Button 
                  className="bg-fuchsia hover:bg-fuchsia-dark"
                  data-testid="button-checkout"
                >
                  <ShoppingBag className="w-4 h-4 ml-1" />
                  ثبت سفارش
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
