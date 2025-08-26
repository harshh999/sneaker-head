import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/contexts/CartContext';
import { ToastProvider } from '@/contexts/ToastContext';
import Cart from '@/components/Cart';
import Wishlist from '@/components/Wishlist';

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sneaker Head - Premium Sneakers in Vadodara",
  description: "Step into style with Sneaker Head. Discover the latest collection of premium sneakers, sports shoes, and lifestyle footwear in Vadodara.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        <ToastProvider>
          <CartProvider>
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <Cart />
            <Wishlist />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
