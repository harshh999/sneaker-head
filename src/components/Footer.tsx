import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Sneaker Head</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Step into style with Vadodara&apos;s premier sneaker destination. We bring you the latest trends and authentic footwear for every lifestyle.
            </p>
            <div className="flex space-x-4">
              <Instagram size={20} className="text-gray-300 hover:text-white cursor-pointer transition-colors" />
              <Facebook size={20} className="text-gray-300 hover:text-white cursor-pointer transition-colors" />
              <Twitter size={20} className="text-gray-300 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/catalogue" className="text-gray-300 hover:text-white transition-colors">All Sneakers</Link></li>
              <li><Link href="/men" className="text-gray-300 hover:text-white transition-colors">Men&apos;s Collection</Link></li>
              <li><Link href="/women" className="text-gray-300 hover:text-white transition-colors">Women&apos;s Collection</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Categories</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Sports Shoes</span></li>
              <li><span className="text-gray-300">Lifestyle Sneakers</span></li>
              <li><span className="text-gray-300">Master Copies</span></li>
              <li><span className="text-gray-300">Limited Edition</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-gray-300 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  123 Fashion Street, Alkapuri,<br />
                  Vadodara, Gujarat 390007
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-gray-300" />
                <span className="text-gray-300 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-gray-300" />
                <span className="text-gray-300 text-sm">info@sneakerhead.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2024 Sneaker Head. All rights reserved. | Made with ❤️ in Vadodara
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
