'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CollectionLinks = () => {
  const collections = [
    {
      title: "Men's Collection",
      subtitle: "Powerful & Athletic",
      href: "/men",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop&auto=format",
      color: "from-blue-600 to-blue-800"
    },
    {
      title: "Women's Collection", 
      subtitle: "Elegant & Stylish",
      href: "/women",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=400&fit=crop&auto=format",
      color: "from-pink-500 to-pink-700"
    },
    {
      title: "Latest Designs",
      subtitle: "Master Copies",
      href: "/catalogue?filter=new",
      image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=400&fit=crop&auto=format",
      color: "from-purple-600 to-purple-800"
    }
  ];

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
          Explore Our Collections
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          From athletic performance to street style - find the perfect sneakers for every occasion
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {collections.map((collection, index) => (
          <motion.div
            key={collection.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-2xl h-80 cursor-pointer"
          >
            <Link href={collection.href}>
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${collection.color} opacity-70 group-hover:opacity-80 transition-opacity duration-300`} />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-sm opacity-90 mb-4">{collection.subtitle}</p>
                  
                  <div className="flex items-center space-x-2 group-hover:space-x-4 transition-all duration-300">
                    <span className="font-semibold">Shop Now</span>
                    <ArrowRight size={20} className="transform group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </motion.div>
              </div>

              {/* Hover Effect */}
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute top-4 right-4 bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-2"
              >
                <ArrowRight size={16} className="text-white" />
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CollectionLinks;
