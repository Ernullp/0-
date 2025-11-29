import { Truck, Shield, Clock, CreditCard } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Truck,
    title: "ارسال سریع",
    description: "ارسال به سراسر کشور",
    color: "from-fuchsia to-fuchsia-dark",
  },
  {
    id: 2,
    icon: Shield,
    title: "ضمانت اصالت",
    description: "تمام کالاها اورجینال",
    color: "from-purple to-purple-dark",
  },
  {
    id: 3,
    icon: Clock,
    title: "پشتیبانی ۲۴/۷",
    description: "پاسخگویی شبانه‌روزی",
    color: "from-gold to-gold-dark",
  },
  {
    id: 4,
    icon: CreditCard,
    title: "پرداخت امن",
    description: "درگاه بانکی معتبر",
    color: "from-success to-success-dark",
  },
];

export default function FeatureBanner() {
  return (
    <section className="container mx-auto px-3 py-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-lg flex items-center gap-3 hover-elevate cursor-pointer"
            data-testid={`card-feature-${feature.id}`}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">{feature.title}</h3>
              <p className="text-xs text-muted-foreground">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
