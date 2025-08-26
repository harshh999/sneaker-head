'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { sneakers } from '@/lib/data';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import ProductModal from './ProductModal';

// CartItem interface for type safety
interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: string[];
  colors: string[];
  sizes: string[];
  category: 'sneakers' | 'sports' | 'lifestyle';
  gender: 'men' | 'women' | 'unisex';
  isNew: boolean;
  description: string;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

const FeaturedProducts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<typeof sneakers[0] | null>(null);
  const featuredSneakers = sneakers.filter(sneaker => sneaker.isNew).slice(0, 6);
  const { dispatch } = useCart();
  const { showToast } = useToast();

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, featuredSneakers.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, featuredSneakers.length - 2)) % Math.max(1, featuredSneakers.length - 2));
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const getColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      'white': 'bg-white',
      'black': 'bg-black',
      'red': 'bg-red-500',
      'blue': 'bg-blue-500',
      'green': 'bg-green-500',
      'yellow': 'bg-yellow-500',
      'purple': 'bg-purple-500',
      'pink': 'bg-pink-500',
      'gray': 'bg-gray-500',
      'grey': 'bg-gray-500',
      'orange': 'bg-orange-500',
      'brown': 'bg-yellow-900',
    };
    return colorMap[color.toLowerCase()] || 'bg-gray-300';
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          New Arrivals
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Fresh drops from top brands. Be the first to step into the latest trends.
        </p>
      </motion.div>

      {/* Desktop Grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredSneakers.map((sneaker, index) => (
          <motion.div
            key={sneaker.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100"
          >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={sneaker.images[0]}
                alt={sneaker.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Badges */}
              {sneaker.isNew && (
                <div className="absolute top-4 left-4 bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  NEW
                </div>
              )}
              
              {sneaker.originalPrice && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  SALE
                </div>
              )}

              {/* Hover Actions */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center space-x-4"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch({ 
                      type: 'ADD_TO_WISHLIST', 
                      payload: sneaker
                    });
                    showToast(`${sneaker.name} added to wishlist!`, 'wishlist');
                  }}
                  aria-label="Add to wishlist"
                  className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                >
                  <Heart size={20} className="text-gray-700" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(sneaker);
                  }}
                  className="bg-gray-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
                >
                  Quick View
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch({ 
                      type: 'ADD_TO_CART', 
                      payload: { 
                        ...sneaker, 
                        selectedSize: sneaker.sizes[0], 
                        selectedColor: sneaker.colors[0],
                        quantity: 1
                      } as CartItem
                    });
                    showToast(`${sneaker.name} added to cart!`, 'cart');
                  }}
                  aria-label="Add to cart"
                  className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                >
                  <ShoppingBag size={20} className="text-gray-700" />
                </motion.button>
              </motion.div>
            </div>

            {/* Product Info */}
            <div className="p-6">
              <div className="mb-2">
                <h3 className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                  {sneaker.name}
                </h3>
                <p className="text-sm text-gray-500">{sneaker.brand}</p>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gray-900">{formatPrice(sneaker.price)}</span>
                  {sneaker.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(sneaker.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="flex space-x-1">
                  {sneaker.colors.slice(0, 3).map((color, i) => (
                    <div
                      key={i}
                      className={`w-4 h-4 rounded-full border ${
                        color.toLowerCase() === 'white' || color.toLowerCase() === 'white/black' 
                          ? 'border-gray-400' 
                          : 'border-gray-200'
                      } ${getColorClass(color)}`}
                    />
                  ))}
                </div>
              </div>

              {/* Always Visible Action Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch({ 
                      type: 'ADD_TO_WISHLIST', 
                      payload: sneaker
                    });
                    showToast(`${sneaker.name} added to wishlist!`, 'wishlist');
                  }}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                >
                  ♥ Wishlist
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(sneaker);
                  }}
                  className="flex-1 bg-gray-900 hover:bg-gray-800 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                >
                  Quick View
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch({ 
                      type: 'ADD_TO_CART', 
                      payload: { 
                        ...sneaker, 
                        selectedSize: sneaker.sizes[0], 
                        selectedColor: sneaker.colors[0],
                        quantity: 1
                      } as CartItem
                    });
                    showToast(`${sneaker.name} added to cart!`, 'cart');
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
                >
                  🛒 Cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Slider */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevSlide}
            aria-label="Previous products"
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next products"
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ArrowRight size={20} />
          </button>
        </div>
        
        <div className="overflow-hidden">
          <motion.div
            animate={{ x: -currentIndex * 100 + '%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex"
          >
            {featuredSneakers.map((sneaker) => (
              <div key={sneaker.id} className="w-full flex-shrink-0 px-4">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="relative aspect-square">
                    <Image
                      src={sneaker.images[0]}
                      alt={sneaker.name}
                      fill
                      className="object-cover"
                    />
                    {sneaker.isNew && (
                      <div className="absolute top-4 left-4 bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        NEW
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900">{sneaker.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{sneaker.brand}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">{formatPrice(sneaker.price)}</span>
                      <div className="flex space-x-1">
                        {sneaker.colors.slice(0, 3).map((color, i) => (
                          <div
                            key={i}
                            className={`w-3 h-3 rounded-full border ${
                              color.toLowerCase() === 'white' || color.toLowerCase() === 'white/black' 
                                ? 'border-gray-400' 
                                : 'border-gray-200'
                            } ${getColorClass(color)}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
};

export default FeaturedProducts;
