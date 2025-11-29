import { Sparkles, Phone, Mail, MapPin, Instagram, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-8">
      {/* Newsletter */}
      <div className="bg-gradient-to-l from-fuchsia to-purple py-8">
        <div className="container mx-auto px-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-1">عضویت در خبرنامه</h3>
              <p className="text-white/80 text-sm">از آخرین تخفیف‌ها و محصولات جدید باخبر شوید</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                className="bg-white/20 border-white/30 text-white placeholder:text-white/60 min-w-[250px]"
                data-testid="input-newsletter-email"
              />
              <Button className="bg-white text-fuchsia hover:bg-peach-light" data-testid="button-newsletter-submit">
                <Send className="w-4 h-4 ml-1" />
                عضویت
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-3 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia to-purple flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-black text-fuchsia-light">درمارخ</h3>
                <p className="text-xs text-gray-400">فروشگاه زیبایی</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              درمارخ بزرگترین فروشگاه آنلاین لوازم آرایشی و بهداشتی با بیش از ۱۰ سال تجربه در خدمت‌رسانی به مشتریان ایرانی.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">دسترسی سریع</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">آرایش صورت</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">مراقبت پوست</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">عطر و ادکلن</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">مراقبت مو</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">برندهای محبوب</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-bold mb-4">خدمات مشتریان</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">پیگیری سفارش</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">شرایط بازگشت کالا</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">سوالات متداول</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">راهنمای خرید</a></li>
              <li><a href="#" className="text-gray-400 hover:text-fuchsia-light transition-colors text-sm">تماس با ما</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">ارتباط با ما</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-fuchsia-light" />
                ۰۲۱-۱۲۳۴۵۶۷۸
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-fuchsia-light" />
                info@dermarokh.ir
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-fuchsia-light flex-shrink-0 mt-0.5" />
                تهران، خیابان ولیعصر، برج آسمان، طبقه ۱۲
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-2 mt-4">
              <Button size="icon" variant="outline" className="rounded-full border-gray-700 hover:bg-fuchsia hover:border-fuchsia" data-testid="button-social-instagram">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full border-gray-700 hover:bg-fuchsia hover:border-fuchsia" data-testid="button-social-telegram">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
          <p>© ۱۴۰۳ درمارخ. تمامی حقوق محفوظ است.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-fuchsia-light transition-colors">حریم خصوصی</a>
            <a href="#" className="hover:text-fuchsia-light transition-colors">شرایط استفاده</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
