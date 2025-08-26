# Sneaker Head - Premium Sneaker Store

A modern, minimal, and aesthetic catalogue website for **Sneaker Head**, a premium sneaker store located in Vadodara. The design is heavily inspired by Nike's catalogue page with a clean, minimalist aesthetic and powerful filtering system.

![Sneaker Head Homepage](https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=600&fit=crop&auto=format)

## ✨ Features

### 🎨 Design & User Experience
- **Nike-inspired design** with clean, minimal aesthetic
- **White background** with black/gray text for premium look
- **Large high-quality product images** in responsive grid layout
- **Smooth animations** powered by Framer Motion
- **Mobile-first responsive design** that works perfectly on all devices

### 🏠 Homepage
- **Hero banner** with bold tagline: "Step Into Style with Sneaker Head"
- **Quick collection links** to Men's, Women's, and Latest Designs
- **Featured product slider** showcasing new arrivals
- **Interactive animations** and hover effects

### 📋 Catalogue System
- **Nike-style product grid** (3-4 columns desktop, 2 mobile)
- **Advanced filtering system**:
  - Gender (Men/Women/Unisex)
  - Price ranges
  - Category (Sneakers/Sports/Lifestyle)
  - New Arrivals toggle
- **Smart sorting options**:
  - Newest first
  - Price: Low to High
  - Price: High to Low
- **Hover animations** with alternate images and quick actions
- **Real-time search** functionality

### 🛍️ Product Features
- **High-quality product images** from multiple angles
- **Detailed product information** with pricing
- **Color variant indicators**
- **Available sizes display**
- **"Add to Wishlist"** and **"Contact to Buy"** actions
- **Sale badges** and **"NEW"** indicators

### 📱 Additional Pages
- **About Us**: Brand story about authenticity and latest trends
- **Contact Page**: Store details, phone, Google Maps integration
- **Collection Pages**: Dedicated Men's and Women's sections

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: TailwindCSS for minimal, clean design
- **Animations**: Framer Motion for smooth interactions
- **Language**: TypeScript for type safety
- **Icons**: Lucide React for consistent iconography
- **Images**: Next.js Image optimization with Unsplash integration

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sneaker-head
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🗂️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── catalogue/         # Product catalogue
│   ├── men/              # Men's collection
│   ├── women/            # Women's collection
│   ├── about/            # About page
│   └── contact/          # Contact page
├── components/            # Reusable components
│   ├── Header.tsx        # Navigation header
│   ├── Footer.tsx        # Site footer
│   ├── Hero.tsx          # Homepage hero section
│   ├── CollectionLinks.tsx # Collection navigation
│   └── FeaturedProducts.tsx # Product showcase
└── lib/
    └── data.ts           # Product data and filters
```

## 🎯 Key Features Implemented

### ✅ Nike-Inspired Design
- Clean white background with professional typography
- Large product images with hover effects
- Minimal, premium aesthetic throughout

### ✅ Advanced Filtering System
- Real-time filtering without page reloads
- Multiple filter categories working together
- Smart search functionality
- Sort options with instant results

### ✅ Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interactions
- Fast loading on all devices

### ✅ Modern Animations
- Smooth page transitions
- Hover effects on products
- Loading animations
- Interactive micro-animations

## 📊 Performance Features

- **Next.js Image Optimization**: Automatic image compression and lazy loading
- **Fast Refresh**: Instant development feedback
- **Static Generation**: Pre-built pages for optimal performance
- **Modern Bundle**: Optimized JavaScript and CSS

## 🎨 Design Philosophy

The website follows Nike's design principles:
- **Minimalism**: Clean, uncluttered interface
- **Focus on Products**: Large, high-quality images
- **Easy Navigation**: Intuitive filtering and search
- **Premium Feel**: Professional typography and spacing
- **Mobile Experience**: Optimized for mobile shopping

## 🛍️ Business Features

- **Store Information**: Located in Vadodara, Gujarat
- **Contact Integration**: WhatsApp and phone call actions
- **Product Showcase**: Master copies and authentic sneakers
- **Brand Focus**: Multi-brand selection (Nike, Adidas, Converse, ASICS)

## 🔧 Configuration

### Image Domains
The project is configured to use Unsplash images. To add more image domains, update `next.config.ts`:

```typescript
images: {
  domains: ['images.unsplash.com', 'your-domain.com'],
}
```

### Styling
TailwindCSS is configured for the design system. Customize colors and fonts in `tailwind.config.js`.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for Sneaker Head store in Vadodara. All rights reserved.

---

**Sneaker Head** - Step Into Style with Premium Footwear in Vadodara, Gujarat 🇮🇳
