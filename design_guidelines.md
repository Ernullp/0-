# DermaRokh (درمارخ) Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Iranian e-commerce platforms (Digikala, Khanoumi, Rojashop) combined with international beauty retailers (Sephora) and Instagram's engagement patterns. The design embraces a "Barbiecore meets professional beauty" aesthetic with a dense, bazaar-like marketplace layout that maximizes selling space.

## Core Design Principles
- **Dense Marketplace Layout**: Minimize whitespace, maximize product visibility - every pixel sells
- **RTL (Right-to-Left) Direction**: Full Persian/Farsi language support with proper text alignment
- **Visual Engagement**: Heavy use of badges, ribbons, gradients, and promotional elements
- **Mobile-First Responsive**: Optimized for mobile shopping while scaling beautifully to desktop

## Color Palette
- **Primary**: #E91E63 (deep fuchsia/magenta) - main brand color, CTAs, headers
- **Secondary**: #FFE0E6 (soft peach/baby pink) - backgrounds, accents
- **CTA Purple**: #9C27B0 (vibrant purple) - secondary buttons, highlights
- **Gold**: #FFD700 - premium badges, special offers
- **Success**: #4CAF50 - confirmation states, stock availability
- **Text**: #333333 - primary text color

## Typography
- **Persian Font**: Use a modern Persian web font via Google Fonts (Vazirmatn or similar)
- **Hierarchy**: Bold headers (24-32px), medium product titles (16-18px), small metadata (12-14px)
- **RTL Alignment**: All text right-aligned with proper Persian number formatting

## Layout & Spacing
- **Spacing Units**: Use Tailwind units of 2, 4, and 8 (p-2, p-4, p-8, etc.)
- **Dense Grid**: Tight spacing between elements (gap-2, gap-4)
- **Rounded Corners**: Apply rounded-lg to rounded-2xl consistently across all components

## Component Library

### Header
- **Sticky Marketing Banner**: Top promotional strip with rotating offers
- **Main Navigation**: Logo (right), search bar (center), cart with floating counter badge (left)
- **Colorful Category Menu**: Horizontal navigation with vibrant background colors

### Hero Section - Bento Grid Layout
- **60% Main Slideshow**: Auto-rotating hero banners (3-4 slides) featuring campaigns
- **40% Stacked Banners**: 2-3 smaller promotional banners stacked vertically
- **Images**: Use vibrant product photography with models, lifestyle shots, and product close-ups

### Instagram Story Circles
- **Brand Showcases**: Circular profile images with gradient borders
- **Horizontal Scroll**: Smooth horizontal scrolling with overflow
- **Labels**: Brand names in Persian beneath each circle

### Crazy Sale Strip
- **Animated Background**: Gradient animation with urgent messaging
- **Live Countdown Timer**: Real-time countdown with Persian numerals
- **Product Carousel**: Auto-scrolling horizontal carousel with quick-add functionality

### Product Categories - Tabbed Interface
- **Tabs**: محبوب‌ترین‌ها (Most Popular), پرفروش‌ترین‌ها (Best Sellers), جدیدترین‌ها (Newest)
- **Product Cards**: 
  - Product image with hover zoom
  - Persian title and brand
  - Star ratings (5-star system)
  - Price with discount strikethrough
  - Promotional badges ("فروش ویژه", "فقط امروز", "تخفیف ویژه")
  - Add-to-basket button with cart icon
- **Grid Layout**: 2 columns mobile, 4-5 columns desktop

### Shopping Cart
- **Floating Counter Badge**: Animated number on cart icon
- **Cart Drawer/Modal**: Slide-in panel with full cart details
- **Item Controls**: Quantity adjustment, remove item, real-time total calculation

### Visual Treatments
- **Badges & Ribbons**: Corner ribbons for discounts, floating badges for "new" or "sale"
- **Shadows**: Heavy drop shadows (shadow-lg, shadow-xl) for depth and hierarchy
- **Gradients**: Use on backgrounds, buttons, and promotional elements
- **Hover Effects**: Subtle scale and shadow increases on interactive elements

## Images
- **Hero Banners**: Vibrant lifestyle shots of women using cosmetics, product collections with pink/purple backgrounds
- **Product Cards**: Clean product photography on white backgrounds
- **Category Banners**: Colorful themed imagery (skincare, makeup, hair care)
- **Story Circles**: Brand logos and product category icons
- **Campaign Banners**: Promotional graphics with Persian text overlays

## Animations
- **Hero Slideshow**: 5-second auto-rotate with fade transitions
- **Crazy Sale Strip**: Infinite horizontal scroll, pulsing countdown timer
- **Cart Counter**: Bounce animation on item addition
- **Product Hover**: Gentle scale-up (scale-105)

## Mobile Considerations
- **Hamburger Menu**: Collapsible navigation for categories
- **Touch-Optimized**: Larger tap targets (min 44x44px)
- **Swipeable Carousels**: Native feel for product browsing
- **Sticky Cart Button**: Fixed bottom bar with cart access

This design creates an immersive, high-energy shopping experience that mirrors the excitement of Iranian beauty marketplaces while maintaining professional e-commerce functionality.