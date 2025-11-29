// todo: remove mock functionality - replace with real API data

export interface Product {
  id: number;
  title: string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  isNew?: boolean;
  inStock: boolean;
}

export interface Brand {
  id: number;
  name: string;
  image: string;
  color: string;
}

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  gradient: string;
}

export interface Campaign {
  id: number;
  title: string;
  image: string;
  gradient: string;
}

export const brands: Brand[] = [
  { id: 1, name: "گلرنگ", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&h=100&fit=crop", color: "#E91E63" },
  { id: 2, name: "لورآل", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=100&h=100&fit=crop", color: "#9C27B0" },
  { id: 3, name: "میبلین", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=100&h=100&fit=crop", color: "#FF4081" },
  { id: 4, name: "نیوآ", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=100&h=100&fit=crop", color: "#2196F3" },
  { id: 5, name: "اوریفلیم", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=100&h=100&fit=crop", color: "#4CAF50" },
  { id: 6, name: "دکتر ژیلا", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=100&h=100&fit=crop", color: "#FF9800" },
  { id: 7, name: "پوست", image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=100&h=100&fit=crop", color: "#795548" },
  { id: 8, name: "سینره", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=100&h=100&fit=crop", color: "#607D8B" },
];

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "فستیوال زیبایی بهاره",
    subtitle: "تا ۵۰٪ تخفیف روی محصولات آرایشی",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=500&fit=crop",
    buttonText: "مشاهده محصولات",
    gradient: "from-fuchsia to-purple",
  },
  {
    id: 2,
    title: "مراقبت از پوست",
    subtitle: "بهترین برندهای ایرانی و خارجی",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=500&fit=crop",
    buttonText: "خرید کنید",
    gradient: "from-purple to-fuchsia-dark",
  },
  {
    id: 3,
    title: "عطر و ادکلن اصل",
    subtitle: "با گارانتی اصالت کالا",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=500&fit=crop",
    buttonText: "کشف کنید",
    gradient: "from-gold to-gold-dark",
  },
];

export const campaigns: Campaign[] = [
  {
    id: 1,
    title: "لوازم آرایش لب",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=200&fit=crop",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: 2,
    title: "مراقبت مو",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=200&fit=crop",
    gradient: "from-amber-500 to-orange-500",
  },
];

export const popularProducts: Product[] = [
  {
    id: 1,
    title: "رژ لب مایع مات",
    brand: "گلرنگ",
    price: 185000,
    originalPrice: 250000,
    discount: 26,
    rating: 4.8,
    reviewCount: 234,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=300&fit=crop",
    badge: "فروش ویژه",
    inStock: true,
  },
  {
    id: 2,
    title: "کرم مرطوب کننده شب",
    brand: "نیوآ",
    price: 320000,
    originalPrice: 400000,
    discount: 20,
    rating: 4.5,
    reviewCount: 189,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=300&h=300&fit=crop",
    badge: "پرفروش",
    inStock: true,
  },
  {
    id: 3,
    title: "ریمل حجم دهنده",
    brand: "میبلین",
    price: 275000,
    originalPrice: 350000,
    discount: 21,
    rating: 4.7,
    reviewCount: 412,
    image: "https://images.unsplash.com/photo-1631214524115-2ba00e3a0d5e?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
  {
    id: 4,
    title: "سرم ویتامین سی",
    brand: "دکتر ژیلا",
    price: 450000,
    originalPrice: 580000,
    discount: 22,
    rating: 4.9,
    reviewCount: 567,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop",
    badge: "فقط امروز",
    inStock: true,
  },
  {
    id: 5,
    title: "پالت سایه چشم",
    brand: "لورآل",
    price: 520000,
    originalPrice: 680000,
    discount: 24,
    rating: 4.6,
    reviewCount: 298,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300&h=300&fit=crop",
    inStock: true,
  },
  {
    id: 6,
    title: "ماسک صورت کلاژن",
    brand: "پوست",
    price: 89000,
    originalPrice: 120000,
    discount: 26,
    rating: 4.4,
    reviewCount: 156,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=300&h=300&fit=crop",
    inStock: true,
  },
  {
    id: 7,
    title: "کرم ضد آفتاب SPF50",
    brand: "اوریفلیم",
    price: 385000,
    originalPrice: 480000,
    discount: 20,
    rating: 4.8,
    reviewCount: 723,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop",
    badge: "پیشنهاد ویژه",
    inStock: true,
  },
  {
    id: 8,
    title: "ادکلن زنانه",
    brand: "سینره",
    price: 890000,
    originalPrice: 1200000,
    discount: 26,
    rating: 4.9,
    reviewCount: 445,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
];

export const bestSellerProducts: Product[] = [
  {
    id: 9,
    title: "فاندیشن فول کاور",
    brand: "میبلین",
    price: 420000,
    originalPrice: 520000,
    discount: 19,
    rating: 4.7,
    reviewCount: 892,
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=300&h=300&fit=crop",
    badge: "پرفروش‌ترین",
    inStock: true,
  },
  {
    id: 10,
    title: "پاک کننده آرایش",
    brand: "گلرنگ",
    price: 145000,
    originalPrice: 180000,
    discount: 19,
    rating: 4.5,
    reviewCount: 634,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop",
    inStock: true,
  },
  {
    id: 11,
    title: "آبرسان هیالورونیک",
    brand: "نیوآ",
    price: 380000,
    originalPrice: 450000,
    discount: 16,
    rating: 4.8,
    reviewCount: 1023,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=300&h=300&fit=crop",
    badge: "محبوب",
    inStock: true,
  },
  {
    id: 12,
    title: "خط چشم مایع",
    brand: "لورآل",
    price: 195000,
    originalPrice: 250000,
    discount: 22,
    rating: 4.6,
    reviewCount: 478,
    image: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=300&h=300&fit=crop",
    inStock: true,
  },
  {
    id: 13,
    title: "برنزر صورت",
    brand: "سینره",
    price: 285000,
    originalPrice: 360000,
    discount: 21,
    rating: 4.4,
    reviewCount: 267,
    image: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=300&h=300&fit=crop",
    inStock: true,
  },
  {
    id: 14,
    title: "روغن آرگان مو",
    brand: "دکتر ژیلا",
    price: 320000,
    originalPrice: 400000,
    discount: 20,
    rating: 4.9,
    reviewCount: 556,
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=300&h=300&fit=crop",
    badge: "ارگانیک",
    inStock: true,
  },
  {
    id: 15,
    title: "کانسیلر پوشش بالا",
    brand: "میبلین",
    price: 235000,
    originalPrice: 290000,
    discount: 19,
    rating: 4.5,
    reviewCount: 389,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop",
    inStock: true,
  },
  {
    id: 16,
    title: "اسپری فیکس آرایش",
    brand: "اوریفلیم",
    price: 175000,
    originalPrice: 220000,
    discount: 20,
    rating: 4.7,
    reviewCount: 312,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=300&h=300&fit=crop",
    inStock: true,
  },
];

export const newProducts: Product[] = [
  {
    id: 17,
    title: "کرم دور چشم ضد چروک",
    brand: "پوست",
    price: 520000,
    originalPrice: 650000,
    discount: 20,
    rating: 4.8,
    reviewCount: 45,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
  {
    id: 18,
    title: "ست براش آرایشی",
    brand: "گلرنگ",
    price: 680000,
    originalPrice: 850000,
    discount: 20,
    rating: 4.9,
    reviewCount: 78,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop",
    isNew: true,
    badge: "جدید",
    inStock: true,
  },
  {
    id: 19,
    title: "لاک ژل بدون UV",
    brand: "سینره",
    price: 125000,
    originalPrice: 160000,
    discount: 22,
    rating: 4.6,
    reviewCount: 92,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
  {
    id: 20,
    title: "ماسک مو کراتین",
    brand: "لورآل",
    price: 420000,
    originalPrice: 520000,
    discount: 19,
    rating: 4.7,
    reviewCount: 134,
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
  {
    id: 21,
    title: "پرایمر صورت",
    brand: "میبلین",
    price: 295000,
    originalPrice: 370000,
    discount: 20,
    rating: 4.5,
    reviewCount: 67,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
  {
    id: 22,
    title: "بالم لب رنگی",
    brand: "نیوآ",
    price: 85000,
    originalPrice: 110000,
    discount: 23,
    rating: 4.8,
    reviewCount: 189,
    image: "https://images.unsplash.com/photo-1591360236480-4ed861025fa1?w=300&h=300&fit=crop",
    isNew: true,
    badge: "محبوب",
    inStock: true,
  },
  {
    id: 23,
    title: "تونر آبرسان",
    brand: "دکتر ژیلا",
    price: 245000,
    originalPrice: 300000,
    discount: 18,
    rating: 4.6,
    reviewCount: 56,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
  {
    id: 24,
    title: "هایلایتر کرمی",
    brand: "اوریفلیم",
    price: 265000,
    originalPrice: 330000,
    discount: 20,
    rating: 4.7,
    reviewCount: 88,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300&h=300&fit=crop",
    isNew: true,
    inStock: true,
  },
];

export const saleProducts: Product[] = [
  popularProducts[0],
  popularProducts[3],
  bestSellerProducts[0],
  bestSellerProducts[5],
  newProducts[1],
  popularProducts[7],
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("fa-IR").format(price);
};

export const categories = [
  { id: 1, name: "آرایش صورت", icon: "Sparkles" },
  { id: 2, name: "مراقبت پوست", icon: "Droplet" },
  { id: 3, name: "آرایش لب", icon: "Heart" },
  { id: 4, name: "مراقبت مو", icon: "Wind" },
  { id: 5, name: "عطر و ادکلن", icon: "Flower2" },
  { id: 6, name: "لوازم بهداشتی", icon: "Leaf" },
  { id: 7, name: "آرایش چشم", icon: "Eye" },
  { id: 8, name: "ناخن", icon: "Palette" },
];
