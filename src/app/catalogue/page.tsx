'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Filter, Grid, List, Heart, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { sneakers, filterOptions, type Sneaker } from '@/lib/data';
import { useCart } from '@/contexts/CartContext';
import ProductModal from '@/components/ProductModal';

const CataloguePage = () => {
  const [filters, setFilters] = useState({
    gender: 'All',
    category: 'All',
    priceRange: 0,
    sortBy: 'newest'
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Sneaker | null>(null);
  const { dispatch } = useCart();
  
  // CartItem interface for type safety
  interface CartItem extends Sneaker {
    quantity: number;
    selectedSize: string;
    selectedColor: string;
  }

  const filteredAndSortedSneakers = useMemo(() => {
    const filtered = sneakers.filter(sneaker => {
      const genderMatch = filters.gender === 'All' || 
        sneaker.gender.toLowerCase() === filters.gender.toLowerCase() ||
        sneaker.gender === 'unisex';
      
      const categoryMatch = filters.category === 'All' ||
        sneaker.category.toLowerCase() === filters.category.toLowerCase();
      
      const priceRange = filterOptions.price[filters.priceRange];
      const priceMatch = sneaker.price >= priceRange.min && sneaker.price <= priceRange.max;
      
      return genderMatch && categoryMatch && priceMatch;
    });

    // Sort the filtered results
    let sorted;
    switch (filters.sortBy) {
      case 'price-asc':
        sorted = filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted = filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        sorted = filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }
    
    return sorted;
  }, [filters]);

  // Pagination
  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredAndSortedSneakers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSneakers = filteredAndSortedSneakers.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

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

    const ProductCard = ({ sneaker, index }: { sneaker: Sneaker; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={sneaker.images[0]}
          alt={sneaker.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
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

        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center space-x-4"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => dispatch({ 
              type: 'ADD_TO_WISHLIST', 
              payload: sneaker
            })}
            aria-label="Add to wishlist"
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
          >
            <Heart size={20} className="text-gray-700" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setSelectedProduct(sneaker)}
            className="bg-gray-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
          >
            Quick View
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => dispatch({ 
              type: 'ADD_TO_CART', 
              payload: { 
                ...sneaker, 
                selectedSize: sneaker.sizes[0], 
                selectedColor: sneaker.colors[0],
                quantity: 1
              } as CartItem
            })}
            aria-label="Add to cart"
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
          >
            <ShoppingBag size={20} className="text-gray-700" />
          </motion.button>
        </motion.div>
      </div>

      <div className="p-6">
        <div className="mb-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
            {sneaker.name}
          </h3>
          <p className="text-sm text-gray-500">{sneaker.brand}</p>
        </div>
        
        <div className="flex items-center justify-between">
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
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            All Sneakers
          </h1>
          <p className="text-lg text-gray-600">
            Discover our complete collection of premium sneakers
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg"
            >
              <Filter size={20} />
              <span>Filters</span>
            </button>

            {/* Desktop Filters */}
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${showFilters ? 'block' : 'hidden lg:grid'}`}>
              <select
                value={filters.gender}
                onChange={(e) => setFilters(prev => ({ ...prev, gender: e.target.value }))}
                aria-label="Filter by gender"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900"
              >
                {filterOptions.gender.map(option => (
                  <option key={option} value={option} className="text-black">{option}</option>
                ))}
              </select>

              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                aria-label="Filter by category"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900"
              >
                {filterOptions.category.map(option => (
                  <option key={option} value={option} className="text-black">{option}</option>
                ))}
              </select>

              <select
                value={filters.priceRange}
                onChange={(e) => setFilters(prev => ({ ...prev, priceRange: parseInt(e.target.value) }))}
                aria-label="Filter by price range"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900"
              >
                {filterOptions.price.map((option, index) => (
                  <option key={option.label} value={index} className="text-black">{option.label}</option>
                ))}
              </select>

              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
                aria-label="Sort products"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-gray-900"
              >
                {filterOptions.sort.map(option => (
                  <option key={option.value} value={option.value} className="text-black">{option.label}</option>
                ))}
              </select>
            </div>

            {/* View Mode and Results */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  <List size={20} />
                </button>
              </div>
              <span className="text-sm text-gray-600">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredAndSortedSneakers.length)} of {filteredAndSortedSneakers.length} products
              </span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-8 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1 md:grid-cols-2'
        }`}>
          {currentSneakers.map((sneaker, index) => (
            <ProductCard key={sneaker.id} sneaker={sneaker} index={index} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4 mt-12">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
              <span>Previous</span>
            </button>
            
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded-lg ${
                    currentPage === page
                      ? 'bg-gray-900 text-white'
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {filteredAndSortedSneakers.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-gray-600 mb-4">No sneakers found matching your filters.</p>
            <button
              onClick={() => setFilters({ gender: 'All', category: 'All', priceRange: 0, sortBy: 'newest' })}
              className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
      
      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default CataloguePage;
