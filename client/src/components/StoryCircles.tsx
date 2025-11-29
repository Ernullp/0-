import { brands } from "@/lib/mock-data";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function StoryCircles() {
  return (
    <section className="container mx-auto px-3 py-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-4">
        <h2 className="text-lg font-bold mb-4 text-foreground" data-testid="text-brands-title">
          برندهای محبوب
        </h2>
        <ScrollArea className="w-full" dir="rtl">
          <div className="flex gap-4 pb-2">
            {brands.map((brand) => (
              <button
                key={brand.id}
                className="flex flex-col items-center gap-2 min-w-[80px] group"
                data-testid={`button-brand-${brand.id}`}
              >
                <div
                  className="relative p-1 rounded-full transition-transform duration-200 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${brand.color}, #9C27B0, #E91E63)`,
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-900 p-0.5">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-center text-foreground group-hover:text-fuchsia transition-colors">
                  {brand.name}
                </span>
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </section>
  );
}
