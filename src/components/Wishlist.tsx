'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';
import { Sneaker } from '@/lib/data';

const Wishlist = () => {
  const { state, dispatch } = useCart();

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const moveToCart = (item: Sneaker) => {
    const cartItem = {
      ...item,
      quantity: 1,
      selectedSize: item.sizes[0], // Default to first available size
      selectedColor: item.colors[0], // Default to first available color
    };
    
    dispatch({ type: 'ADD_TO_CART', payload: cartItem });
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: item.id });
  };

  return (
    <AnimatePresence>
      {state.isWishlistOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={() => dispatch({ type: 'TOGGLE_WISHLIST' })}
          />

          {/* Wishlist Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center space-x-2">
                <Heart size={24} className="text-red-500" />
                <h2 className="text-xl font-bold">Wishlist</h2>
                {state.wishlist.length > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {state.wishlist.length}
                  </span>
                )}
              </div>
              <button
                onClick={() => dispatch({ type: 'TOGGLE_WISHLIST' })}
                aria-label="Close wishlist"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Wishlist Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {state.wishlist.length === 0 ? (
                <div className="text-center py-12">
                  <Heart size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Your wishlist is empty</h3>
                  <p className="text-gray-500">Add some sneakers you love!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {state.wishlist.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex space-x-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="relative w-20 h-20 flex-shrink-0">
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          fill
                          className="object-cover rounded-md"
                        />
                        {item.isNew && (
                          <div className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs px-1 py-0.5 rounded-full">
                            NEW
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        <div>
                          <h3 className="font-semibold text-sm">{item.name}</h3>
                          <p className="text-xs text-gray-500">{item.brand}</p>
                          <p className="font-semibold text-sm text-gray-900">{formatPrice(item.price)}</p>
                          {item.originalPrice && (
                            <p className="text-xs text-gray-500 line-through">
                              {formatPrice(item.originalPrice)}
                            </p>
                          )}
                        </div>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => moveToCart(item)}
                            className="flex-1 bg-gray-900 text-white py-2 px-3 rounded text-xs font-medium hover:bg-gray-800 transition-colors flex items-center justify-center space-x-1"
                          >
                            <ShoppingBag size={12} />
                            <span>Add to Cart</span>
                          </button>
                          
                          <button
                            onClick={() => dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: item.id })}
                            aria-label="Remove from wishlist"
                            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {state.wishlist.length > 0 && (
              <div className="border-t p-6">
                <p className="text-sm text-gray-600 text-center mb-4">
                  {state.wishlist.length} item{state.wishlist.length !== 1 ? 's' : ''} in your wishlist
                </p>
                <button
                  onClick={() => {
                    state.wishlist.forEach(item => moveToCart(item));
                  }}
                  className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                >
                  Add All to Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Wishlist;
