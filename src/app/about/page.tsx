'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Users, MapPin, Clock } from 'lucide-react';

const AboutPage = () => {
  const stats = [
    { icon: Award, label: 'Years of Experience', value: '8+' },
    { icon: Users, label: 'Happy Customers', value: '5000+' },
    { icon: MapPin, label: 'Store Locations', value: '1' },
    { icon: Clock, label: 'Operating Hours', value: '12/7' },
  ];

  const values = [
    {
      title: 'Authenticity',
      description: 'We guarantee the authenticity of every sneaker in our collection. From original releases to premium master copies, quality is our promise.',
      icon: '🏆'
    },
    {
      title: 'Latest Trends',
      description: 'Stay ahead of the fashion curve with our constantly updated inventory of the latest sneaker releases and trending styles.',
      icon: '⚡'
    },
    {
      title: 'Expert Curation',
      description: 'Our team carefully selects each sneaker to ensure you have access to the best in comfort, style, and performance.',
      icon: '👟'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  About Sneaker Head
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Born in the heart of Vadodara, Sneaker Head has been the go-to destination for sneaker enthusiasts since 2016. 
                  We&apos;re more than just a store – we&apos;re a community of people who believe that the right pair of sneakers 
                  can transform not just your outfit, but your entire day.
                </p>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-600">
                  From the latest Nike drops to timeless classics, from high-performance athletic shoes to street-style statements, 
                  we curate a collection that speaks to every sneaker lover&apos;s soul.
                </p>
                <p className="text-gray-600">
                  Located in the vibrant city of Vadodara, we&apos;ve built our reputation on authenticity, quality, and an 
                  unwavering commitment to helping our customers step into their best style.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&auto=format"
                  alt="Sneaker Head Store"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gray-900 text-white rounded-full">
                    <stat.icon size={24} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence goes beyond just selling shoes. Here&apos;s what makes Sneaker Head special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Story
              </h2>
              <p className="text-gray-300 leading-relaxed">
                It all started with a simple passion for sneakers and a vision to bring the world&apos;s best 
                footwear to Vadodara. What began as a small collection has grown into a comprehensive destination 
                for sneaker enthusiasts across Gujarat.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Today, we&apos;re proud to serve thousands of customers who trust us for authentic sneakers, 
                expert advice, and the latest in footwear fashion. Our journey continues as we expand our 
                collection and strengthen our commitment to the sneaker community.
              </p>
              <p className="text-gray-300 leading-relaxed">
                At Sneaker Head, every pair tells a story. What&apos;s yours?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop&auto=format"
                  alt="Sneaker Collection"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Ready to Find Your Perfect Pair?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Visit our store in Vadodara or browse our online collection. 
              Let&apos;s help you step into your style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/catalogue"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
              >
                Shop Collection
              </motion.a>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-colors duration-200"
              >
                Visit Store
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
