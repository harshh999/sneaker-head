'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Plus, Minus, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import Image from 'next/image';
import { Sneaker } from '@/lib/data';
import { useCart } from '@/contexts/CartContext';

interface ProductModalProps {
  product: Sneaker | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { state, dispatch } = useCart();

  if (!product) return null;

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
      'navy': 'bg-blue-900',
      'black/red': 'bg-black',
      'white/black': 'bg-white',
      'royal blue': 'bg-blue-600',
    };
    return colorMap[color.toLowerCase()] || 'bg-gray-300';
  };

  const isInWishlist = state.wishlist.some(item => item.id === product.id);
  const discountPercentage = product.originalPrice ? 
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }

    const cartItem = {
      ...product,
      quantity,
      selectedSize,
      selectedColor,
    };

    dispatch({ type: 'ADD_TO_CART', payload: cartItem });
    onClose();
  };

  const toggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                {/* Images Section */}
                <div className="relative p-6">
                  <button
                    onClick={onClose}
                    aria-label="Close product details"
                    className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50"
                  >
                    <X size={20} />
                  </button>

                  {/* Main Image */}
                  <div className="relative aspect-square mb-4 rounded-xl overflow-hidden">
                    <Image
                      src={product.images[selectedImageIndex]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                    {product.isNew && (
                      <div className="absolute top-4 left-4 bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        NEW
                      </div>
                    )}
                    {discountPercentage > 0 && (
                      <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        -{discountPercentage}%
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Images */}
                  <div className="flex space-x-2 overflow-x-auto">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        aria-label={`View image ${index + 1}`}
                        className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 ${
                          selectedImageIndex === index ? 'border-gray-900' : 'border-gray-200'
                        }`}
                      >
                        <Image src={image} alt={`${product.name} ${index + 1}`} fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Details Section */}
                <div className="p-6 overflow-y-auto">
                  <div className="space-y-6">
                    {/* Header */}
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{product.name}</h1>
                          <p className="text-lg text-gray-600">{product.brand}</p>
                        </div>
                        <button
                          onClick={toggleWishlist}
                          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                          className={`p-2 rounded-full ${isInWishlist ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600'} hover:scale-110 transition-all`}
                        >
                          <Heart size={24} fill={isInWishlist ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} fill="currentColor" />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">(4.8) • 124 reviews</span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl font-bold text-gray-900">{formatPrice(product.price)}</span>
                        {product.originalPrice && (
                          <span className="text-xl text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-gray-600 leading-relaxed">{product.description}</p>
                    </div>

                    {/* Color Selection */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Color</h3>
                      <div className="flex space-x-3">
                        {product.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            aria-label={`Select ${color} color`}
                            className={`w-12 h-12 rounded-full border-2 ${
                              selectedColor === color ? 'border-gray-900' : 
                              color.toLowerCase() === 'white' || color.toLowerCase() === 'white/black' ? 'border-gray-400' : 'border-gray-300'
                            } ${getColorClass(color)} transition-colors ${
                              color.toLowerCase() === 'white' || color.toLowerCase() === 'white/black' ? 'ring-1 ring-gray-200' : ''
                            }`}
                            title={color}
                          />
                        ))}
                      </div>
                      {selectedColor && (
                        <p className="text-sm text-gray-600 mt-2">Selected: {selectedColor}</p>
                      )}
                    </div>

                    {/* Size Selection */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Size</h3>
                      <div className="grid grid-cols-4 gap-2">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            aria-label={`Select size ${size}`}
                            className={`py-3 text-center border rounded-lg font-medium ${
                              selectedSize === size
                                ? 'border-gray-900 bg-gray-900 text-white'
                                : 'border-gray-300 text-gray-700 hover:border-gray-400'
                            } transition-colors`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Quantity</h3>
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          aria-label="Decrease quantity"
                          className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <button
                        onClick={handleAddToCart}
                        className="w-full bg-gray-900 text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                      >
                        <ShoppingBag size={20} />
                        <span>Add to Cart • {formatPrice(product.price * quantity)}</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          handleAddToCart();
                          dispatch({ type: 'TOGGLE_CART' });
                        }}
                        className="w-full border-2 border-gray-900 text-gray-900 py-4 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-colors"
                      >
                        Buy Now
                      </button>
                    </div>

                    {/* Features */}
                    <div className="border-t pt-6">
                      <div className="grid grid-cols-1 gap-4">
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <Truck size={16} />
                          <span>Free delivery in Vadodara</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <RotateCcw size={16} />
                          <span>7-day exchange policy</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <Shield size={16} />
                          <span>100% authentic guarantee</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;
