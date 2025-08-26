'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShoppingBag, Heart, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'cart' | 'wishlist';
  isVisible: boolean;
  onClose: () => void;
}

const Toast = ({ message, type, isVisible, onClose }: ToastProps) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <Check size={20} className="text-green-600" />;
      case 'cart':
        return <ShoppingBag size={20} className="text-blue-600" />;
      case 'wishlist':
        return <Heart size={20} className="text-red-600" />;
      case 'error':
        return <X size={20} className="text-red-600" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'cart':
        return 'bg-blue-50 border-blue-200';
      case 'wishlist':
        return 'bg-red-50 border-red-200';
      case 'error':
        return 'bg-red-50 border-red-200';
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          className={`fixed top-4 right-4 z-[100] ${getBgColor()} border rounded-lg p-4 shadow-lg max-w-sm`}
        >
          <div className="flex items-center space-x-3">
            {getIcon()}
            <p className="text-gray-900 font-medium flex-1">{message}</p>
            <button
              onClick={onClose}
              aria-label="Close notification"
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
