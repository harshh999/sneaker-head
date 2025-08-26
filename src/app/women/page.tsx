'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Filter, Grid, List, Heart, ShoppingBag } from 'lucide-react';
import { sneakers, filterOptions, type Sneaker } from '@/lib/data';

const WomenPage = () => {
  const [filters, setFilters] = useState({
    category: 'All',
    priceRange: 0,
    sortBy: 'newest'
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedSneakers = useMemo(() => {
    const filtered = sneakers.filter(sneaker => {
      const genderMatch = sneaker.gender === 'women' || sneaker.gender === 'unisex';
      const categoryMatch = filters.category === 'All' ||
        sneaker.category.toLowerCase() === filters.category.toLowerCase();
      
      const priceRange = filterOptions.price[filters.priceRange];
      const priceMatch = sneaker.price >= priceRange.min && sneaker.price <= priceRange.max;
      
      return genderMatch && categoryMatch && priceMatch;
    });

    // Sort the filtered results
    switch (filters.sortBy) {
      case 'price-asc':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return filtered.sort((a, b) => b.price - a.price);
      case 'newest':
      default:
        return filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }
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
      transition={{ duration: 0.6, delay: index * 0.05 }}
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
          <div className="absolute top-4 left-4 bg-pink-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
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
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
          >
            <Heart size={20} className="text-gray-700" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-700 transition-colors"
          >
            View Details
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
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
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Women&apos;s Collection
          </h1>
          <p className="text-lg text-gray-600">
            Elegant style meets comfort. Discover sneakers designed for the modern woman.
          </p>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-lg"
            >
              <Filter size={20} />
              <span>Filters</span>
            </button>

            {/* Desktop Filters */}
            <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${showFilters ? 'block' : 'hidden lg:grid'}`}>
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                aria-label="Filter by category"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent"
              >
                {filterOptions.category.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>

              <select
                value={filters.priceRange}
                onChange={(e) => setFilters(prev => ({ ...prev, priceRange: parseInt(e.target.value) }))}
                aria-label="Filter by price range"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent"
              >
                {filterOptions.price.map((option, index) => (
                  <option key={option.label} value={index}>{option.label}</option>
                ))}
              </select>

              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
                aria-label="Sort products"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-600 focus:border-transparent"
              >
                {filterOptions.sort.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            {/* View Mode and Results */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  <List size={20} />
                </button>
              </div>
              <span className="text-sm text-gray-600">
                {filteredAndSortedSneakers.length} products
              </span>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className={`grid gap-8 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1 md:grid-cols-2'
        }`}>
          {filteredAndSortedSneakers.map((sneaker, index) => (
            <ProductCard key={sneaker.id} sneaker={sneaker} index={index} />
          ))}
        </div>

        {filteredAndSortedSneakers.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-gray-600 mb-4">No women&apos;s sneakers found matching your filters.</p>
            <button
              onClick={() => setFilters({ category: 'All', priceRange: 0, sortBy: 'newest' })}
              className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WomenPage;
