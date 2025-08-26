export interface Sneaker {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: 'sneakers' | 'sports' | 'lifestyle';
  gender: 'men' | 'women' | 'unisex';
  isNew: boolean;
  description: string;
  colors: string[];
  sizes: string[];
}

export const sneakers: Sneaker[] = [
  // Men's Sneakers - Premium Collection
  {
    id: '1',
    name: 'Air Max 270',
    brand: 'Nike',
    price: 12999,
    originalPrice: 14999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'The Nike Air Max 270 delivers visible cushioning under every step with sleek modern design.',
    colors: ['Black', 'White', 'Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '2',
    name: 'Air Jordan 1 Retro High',
    brand: 'Nike',
    price: 16999,
    originalPrice: 19999,
    images: [
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: true,
    description: 'The legendary Air Jordan 1 that started the legacy. A timeless classic.',
    colors: ['Black/Red', 'White/Black', 'Royal Blue'],
    sizes: ['7', '8', '9', '10', '11', '12', '13']
  },
  {
    id: '3',
    name: 'Air Force 1 Low',
    brand: 'Nike',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sneakers',
    gender: 'unisex',
    isNew: false,
    description: 'The classic that put Nike on the map. Clean, crisp, and forever cool.',
    colors: ['White', 'Black', 'Navy'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '4',
    name: 'Ultraboost 22',
    brand: 'Adidas',
    price: 18999,
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'Made with a series of recycled materials for endless energy return.',
    colors: ['Blue', 'Black', 'White', 'Gray'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '5',
    name: 'Air Max 90',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'The perfect mix of classic design and modern comfort.',
    colors: ['White/Red', 'Black/White', 'Gray'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '6',
    name: 'Yeezy Boost 350 V2',
    brand: 'Adidas',
    price: 24999,
    originalPrice: 29999,
    images: [
      'https://images.unsplash.com/photo-1552066344-2464c1135c32?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Iconic silhouette with Boost technology for ultimate comfort.',
    colors: ['Zebra', 'Black', 'Cream'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '7',
    name: 'React Element 55',
    brand: 'Nike',
    price: 13499,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: false,
    description: 'Lightweight comfort with React foam cushioning.',
    colors: ['Black/White', 'Navy/Orange', 'Gray'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '8',
    name: 'NMD_R1',
    brand: 'Adidas',
    price: 15999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Street-ready style with Boost midsole technology.',
    colors: ['Black', 'White', 'Red', 'Blue'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '9',
    name: 'Vans Old Skool',
    brand: 'Vans',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'The classic skate shoe with iconic side stripe.',
    colors: ['Black/White', 'White', 'Navy', 'Red'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '10',
    name: 'Gel-Lyte III',
    brand: 'ASICS',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Retro runner with split tongue design and GEL cushioning.',
    colors: ['White/Blue', 'Black/Red', 'Gray'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '11',
    name: 'Air Max 1',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1606107557808-f06b8a580d37?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'The original Air Max with visible Air cushioning.',
    colors: ['White/Red', 'Black', 'Gray/Blue'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '12',
    name: 'ZoomX Vaporfly',
    brand: 'Nike',
    price: 21999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606107557808-f06b8a580d37?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'Elite racing shoe designed for marathon runners.',
    colors: ['Pink/Black', 'Blue/Orange', 'White'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '13',
    name: 'Chuck Taylor All Star',
    brand: 'Converse',
    price: 4999,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'The original basketball shoe that became a cultural icon.',
    colors: ['Black', 'White', 'Red', 'Navy', 'Green'],
    sizes: ['5', '6', '7', '8', '9', '10', '11']
  },
  {
    id: '14',
    name: 'Stan Smith',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Clean and simple design with enduring appeal.',
    colors: ['White/Green', 'White/Navy', 'All White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '15',
    name: 'Air Jordan 4',
    brand: 'Nike',
    price: 19999,
    originalPrice: 22999,
    images: [
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: true,
    description: 'Michael Jordan\'s championship shoe with iconic mesh panels.',
    colors: ['White/Red', 'Black/Red', 'Gray'],
    sizes: ['7', '8', '9', '10', '11', '12', '13']
  },
  {
    id: '16',
    name: 'UltraBoost 21',
    brand: 'Adidas',
    price: 17999,
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: false,
    description: 'More boost, more energy return, more comfort.',
    colors: ['Black', 'White', 'Navy', 'Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '17',
    name: 'React Infinity Run',
    brand: 'Nike',
    price: 13499,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: false,
    description: 'Soft, smooth ride designed to help keep you running.',
    colors: ['Black/White', 'Blue/Orange', 'Gray'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '18',
    name: 'Blazer Mid 77',
    brand: 'Nike',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Vintage basketball style meets modern streetwear.',
    colors: ['White/Black', 'White/Red', 'Navy'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '19',
    name: 'Superstar',
    brand: 'Adidas',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552066344-2464c1135c32?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'The shell toe icon that conquered the streets.',
    colors: ['White/Black', 'Black/White', 'All White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '20',
    name: 'Air Max 97',
    brand: 'Nike',
    price: 14999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Inspired by bullet trains with full-length Air cushioning.',
    colors: ['Silver/Red', 'Black/White', 'Gold'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },

  // Women's Collection
  {
    id: '42',
    name: 'Air Max 270 React',
    brand: 'Nike',
    price: 13499,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Combines visible Air Max and React foam for ultimate comfort.',
    colors: ['Pink/White', 'Purple/Blue', 'Mint Green'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '43',
    name: 'UltraBoost 22 Women',
    brand: 'Adidas',
    price: 18999,
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: true,
    description: 'Engineered for women with female-specific fit.',
    colors: ['Rose Gold', 'Lilac', 'Coral', 'White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '44',
    name: 'Air Force 1 Shadow',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Classic Air Force 1 with layered details and bold design.',
    colors: ['White/Pink', 'Pastel Multi', 'All White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '24',
    name: 'NMD_R1 Women',
    brand: 'Adidas',
    price: 15999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Street-style meets athletic performance with Boost technology.',
    colors: ['Pink', 'Purple', 'Mint', 'Black'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '25',
    name: 'Gel-Kayano 28',
    brand: 'ASICS',
    price: 15999,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: false,
    description: 'Premium stability running shoe with advanced cushioning.',
    colors: ['Pink/Purple', 'Blue/Coral', 'Black/Silver'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '26',
    name: 'Air Jordan 1 Low',
    brand: 'Nike',
    price: 12999,
    images: [
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sneakers',
    gender: 'women',
    isNew: true,
    description: 'Low-top version of the legendary Air Jordan 1.',
    colors: ['White/Pink', 'Black/White', 'Purple/Gold'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '27',
    name: 'Stan Smith Women',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Timeless tennis-inspired design with modern comfort.',
    colors: ['White/Pink', 'White/Green', 'All White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '28',
    name: 'Vans Old Skool Platform',
    brand: 'Vans',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Classic skate shoe elevated with platform sole.',
    colors: ['Black/White', 'Pink', 'Checkered', 'White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '29',
    name: 'Air Max 95',
    brand: 'Nike',
    price: 16999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Inspired by human anatomy with layered upper design.',
    colors: ['Pink/White', 'Gray/Purple', 'Black/Gold'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '30',
    name: 'Chuck 70 High Top',
    brand: 'Converse',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Premium version of the classic Chuck Taylor with enhanced comfort.',
    colors: ['Vintage White', 'Black', 'Pink', 'Yellow'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '31',
    name: 'React Element 55',
    brand: 'Nike',
    price: 13499,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: false,
    description: 'Futuristic design meets comfortable React cushioning.',
    colors: ['White/Pink', 'Black/Purple', 'Mint/Coral'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '32',
    name: 'Superstar Platform',
    brand: 'Adidas',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552066344-2464c1135c32?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Iconic shell toe elevated with platform sole.',
    colors: ['White/Black', 'Pink/White', 'Holographic'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '33',
    name: 'ZoomX Invincible',
    brand: 'Nike',
    price: 19999,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606107557808-f06b8a580d37?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: true,
    description: 'Maximum cushioning for everyday runs and long distances.',
    colors: ['Pink/Orange', 'Purple/Blue', 'White/Black'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '34',
    name: 'Gel-Nimbus 24',
    brand: 'ASICS',
    price: 14999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: false,
    description: 'Premium neutral running shoe with excellent cushioning.',
    colors: ['Pink/Silver', 'Blue/White', 'Black/Gold'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '35',
    name: 'Blazer Low 77',
    brand: 'Nike',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Low-top version of the vintage basketball classic.',
    colors: ['White/Pink', 'Cream/Brown', 'Navy/White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '36',
    name: 'Forum Low',
    brand: 'Adidas',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Basketball heritage meets modern street style.',
    colors: ['White/Pink', 'Cream/Gold', 'Black/White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '37',
    name: 'Air Max 90 LX',
    brand: 'Nike',
    price: 13999,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Luxe take on the classic Air Max 90 with premium materials.',
    colors: ['Velvet Rose', 'Coconut Milk', 'Particle Gray'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '38',
    name: 'Classic Leather',
    brand: 'Reebok',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1606107557808-f06b8a580d37?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Timeless leather sneaker with clean, classic lines.',
    colors: ['White', 'Pink', 'Black', 'Beige'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '39',
    name: 'Falcon',
    brand: 'Adidas',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Bold 90s-inspired design with chunky silhouette.',
    colors: ['Raw White/Pink', 'Core Black', 'Crystal White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '40',
    name: 'Dunk Low',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop&q=80'
    ],
    category: 'sneakers',
    gender: 'women',
    isNew: true,
    description: 'College basketball heritage with streetwear appeal.',
    colors: ['White/Pink', 'Panda', 'University Blue'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '41',
    name: 'Air Max 270',
    brand: 'Nike',
    price: 12999,
    originalPrice: 14999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'The Nike Air Max 270 delivers visible cushioning under every step.',
    colors: ['Black', 'White', 'Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '102',
    name: 'Air Jordan 1 Retro High',
    brand: 'Nike',
    price: 16999,
    originalPrice: 19999,
    images: [
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: true,
    description: 'The shoe that started it all.',
    colors: ['Black/Red', 'White/Black', 'Royal Blue'],
    sizes: ['7', '8', '9', '10', '11', '12', '13']
  },
  {
    id: '103',
    name: 'Air Force 1 Low',
    brand: 'Nike',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: false,
    description: 'The classic that put Nike on the map.',
    colors: ['White', 'Black', 'Triple White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '4',
    name: 'Ultraboost 22',
    brand: 'Adidas',
    price: 18999,
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'Made with a series of recycled materials.',
    colors: ['Core Black', 'Cloud White', 'Solar Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '5',
    name: 'Dunk Low',
    brand: 'Nike',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: true,
    description: 'Created for the hardwood but taken to the streets.',
    colors: ['Panda', 'University Blue', 'Syracuse'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '6',
    name: 'NMD R1',
    brand: 'Adidas',
    price: 13999,
    images: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Inspired by the past, designed for the future.',
    colors: ['Core Black', 'Solar Red', 'Cloud White'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '7',
    name: 'Blazer Mid 77',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Praised by the likes of George Gervin.',
    colors: ['White/Black', 'Vintage Navy', 'University Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '8',
    name: 'Old Skool',
    brand: 'Vans',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'The Vans classic with the iconic side stripe.',
    colors: ['Black/White', 'Navy', 'Checkerboard'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '9',
    name: 'Yeezy Boost 350 V2',
    brand: 'Adidas',
    price: 24999,
    images: [
      'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'The most coveted sneaker of the decade.',
    colors: ['Cream White', 'Core Black', 'Zebra'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '10',
    name: 'Air Max 90',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1448387473223-5c37445527e7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Nothing as fly, nothing as comfortable, nothing as proven.',
    colors: ['White/Grey', 'Triple Black', 'Infrared'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '11',
    name: 'ZoomX Vaporfly Next%',
    brand: 'Nike',
    price: 21999,
    images: [
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'Designed to help you run your fastest race.',
    colors: ['Bright Crimson', 'Electric Green', 'Blue Ribbon'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '12',
    name: 'Gel-Lyte III',
    brand: 'ASICS',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Retro runner with split-tongue design.',
    colors: ['White/Blue', 'Black/Red', 'Sage Green'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '13',
    name: 'Superstar',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'The shell toe legend that started it all.',
    colors: ['White/Black', 'Core Black', 'Cloud White'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '14',
    name: 'Court Vision Low',
    brand: 'Nike',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: false,
    description: 'Classic basketball style meets modern comfort.',
    colors: ['White/Black', 'Triple White', 'Navy'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '15',
    name: 'React Element 55',
    brand: 'Nike',
    price: 12999,
    images: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Nike React technology in a striking silhouette.',
    colors: ['Black/Dark Grey', 'White/Royal', 'Solar Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '16',
    name: 'Chuck 70 High Top',
    brand: 'Converse',
    price: 7499,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Reconstructed classic with premium materials.',
    colors: ['Black', 'White', 'Vintage Khaki', 'University Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '17',
    name: 'Speed Trainer',
    brand: 'Balenciaga',
    price: 49999,
    images: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Sock-like silhouette with luxury appeal.',
    colors: ['Triple Black', 'White/Black', 'Grey'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '18',
    name: 'Air Max 97',
    brand: 'Nike',
    price: 15999,
    images: [
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Inspired by Japanese bullet trains.',
    colors: ['Silver Bullet', 'Triple Black', 'Gold'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '19',
    name: 'Forum Low',
    brand: 'Adidas',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1561909848-977d0617f275?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: true,
    description: 'Basketball heritage meets street style.',
    colors: ['Cloud White', 'Core Black', 'Chalk White'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '20',
    name: 'Alphafly Next%',
    brand: 'Nike',
    price: 27999,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'The most innovative racing shoe ever.',
    colors: ['Bright Crimson', 'Electric Blue', 'Volt'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },

  // Women's Sneakers (20 items)
  {
    id: '21',
    name: 'React Infinity Run',
    brand: 'Nike',
    price: 13499,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'women',
    isNew: false,
    description: 'A soft, smooth ride designed to help keep you running.',
    colors: ['Pink Blast', 'Purple', 'White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '22',
    name: 'Stan Smith',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Clean and simple with an enduring design.',
    colors: ['White/Green', 'White/Pink', 'All White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '23',
    name: 'Gel-Kayano 28',
    brand: 'ASICS',
    price: 15999,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'women',
    isNew: false,
    description: 'Stability and comfort for long distance running.',
    colors: ['Pink Glo', 'Glacier Grey', 'Black'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '124',
    name: 'Air Max 270 Women',
    brand: 'Nike',
    price: 12499,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Big Air meets bold style.',
    colors: ['Rose Gold', 'Violet', 'Summit White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '25',
    name: 'Ultraboost 22 Women',
    brand: 'Adidas',
    price: 17999,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'women',
    isNew: true,
    description: 'Made to move with you, wherever you go.',
    colors: ['Wonder Rose', 'Cloud White', 'Core Black'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '26',
    name: 'Air Force 1 Shadow',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'women',
    isNew: true,
    description: 'A twist on the classic with layered style.',
    colors: ['Pale Ivory', 'Pink Foam', 'White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '27',
    name: 'Dunk Low Women',
    brand: 'Nike',
    price: 9499,
    images: [
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'women',
    isNew: true,
    description: 'Vintage basketball vibes with modern appeal.',
    colors: ['Light Bone', 'Coconut Milk', 'Pink'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '28',
    name: 'Gazelle',
    brand: 'Adidas',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Retro suede style with modern comfort.',
    colors: ['Wonder Pink', 'Clear Pink', 'Vapour Green'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '29',
    name: 'Chuck Taylor All Star Lift',
    brand: 'Converse',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Classic canvas with elevated platform.',
    colors: ['White', 'Black', 'Vintage White', 'Pink'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '30',
    name: 'Old Skool Platform',
    brand: 'Vans',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Classic style with extra height.',
    colors: ['True White', 'Black', 'Strawberry Pink'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '31',
    name: 'Air Max 90 Women',
    brand: 'Nike',
    price: 11499,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1448387473223-5c37445527e7?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'The legend lives on in premium style.',
    colors: ['Photon Dust', 'Light Bone', 'Pink Oxford'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '32',
    name: 'NMD R1 Women',
    brand: 'Adidas',
    price: 13499,
    images: [
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Modern nomad for the urban explorer.',
    colors: ['Wonder Pink', 'Cloud White', 'Chalk Coral'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '33',
    name: 'Blazer Mid 77 Women',
    brand: 'Nike',
    price: 10499,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Vintage basketball meets modern femininity.',
    colors: ['Summit White', 'Desert Berry', 'Pink Oxford'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '34',
    name: 'Yeezy Boost 350 V2 Women',
    brand: 'Adidas',
    price: 23999,
    images: [
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Streetwear luxury meets athletic performance.',
    colors: ['Bone', 'Light', 'Marsh'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '35',
    name: 'Superstar Women',
    brand: 'Adidas',
    price: 7499,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Shell toe icon in fresh colorways.',
    colors: ['Cloud White', 'Wonder Pink', 'Clear Pink'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '36',
    name: 'React Element 55 Women',
    brand: 'Nike',
    price: 12499,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Futuristic design meets everyday comfort.',
    colors: ['Pale Pink', 'White/Pink', 'Light Bone'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '37',
    name: 'Air Jordan 1 Low Women',
    brand: 'Nike',
    price: 14999,
    images: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'women',
    isNew: true,
    description: 'Classic Jordan style in a low-top silhouette.',
    colors: ['White/Pink', 'Desert Berry', 'Light Bone'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '38',
    name: 'Gel-Nimbus 23',
    brand: 'ASICS',
    price: 14999,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'women',
    isNew: false,
    description: 'Maximum comfort for every mile.',
    colors: ['Digital Aqua', 'Rose Gold', 'White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '39',
    name: 'Court Vision Low Women',
    brand: 'Nike',
    price: 5499,
    images: [
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'women',
    isNew: false,
    description: 'Court-inspired style for everyday wear.',
    colors: ['White/Pink', 'Light Bone', 'Summit White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '40',
    name: 'Forum Low Women',
    brand: 'Adidas',
    price: 8499,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1561909848-977d0617f275?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'women',
    isNew: true,
    description: 'Retro basketball style with premium materials.',
    colors: ['Cloud White', 'Chalk White', 'Pink Tint'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },

  // Unisex Sneakers (20 items)
  {
    id: '41',
    name: 'Chuck Taylor All Star',
    brand: 'Converse',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'The original basketball shoe.',
    colors: ['Black', 'White', 'Red', 'Navy'],
    sizes: ['5', '6', '7', '8', '9', '10', '11']
  },
  {
    id: '42',
    name: 'Air Force 1 Mid',
    brand: 'Nike',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop'
    ],
    category: 'sneakers',
    gender: 'unisex',
    isNew: false,
    description: 'Mid-top version of the legendary AF1.',
    colors: ['White', 'Black', 'Triple White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '43',
    name: 'Classic Leather',
    brand: 'Reebok',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Timeless leather upper with vintage appeal.',
    colors: ['White', 'Black', 'Grey'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '44',
    name: 'Sk8-Hi',
    brand: 'Vans',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'High-top with the iconic side stripe.',
    colors: ['Black/White', 'True White', 'Checkerboard'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '45',
    name: 'Continental 80',
    brand: 'Adidas',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Retro tennis style with premium leather.',
    colors: ['Cloud White', 'Core Black', 'Off White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '46',
    name: 'Cortez',
    brand: 'Nike',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1448387473223-5c37445527e7?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'The first track shoe that changed everything.',
    colors: ['White/Red', 'White/Black', 'All White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '47',
    name: 'Club C 85',
    brand: 'Reebok',
    price: 7499,
    images: [
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Classic tennis silhouette with retro vibes.',
    colors: ['White/Green', 'White/Navy', 'Chalk/Paper'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '48',
    name: 'One Star',
    brand: 'Converse',
    price: 6499,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Iconic star logo with suede construction.',
    colors: ['Black', 'White', 'Vintage Khaki'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '49',
    name: 'Campus',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Suede upper with vintage basketball DNA.',
    colors: ['Core Black', 'Collegiate Navy', 'Grey'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '50',
    name: 'Air Max 1',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1448387473223-5c37445527e7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'The sneaker that started the Air Max legacy.',
    colors: ['White/Grey/Red', 'Triple Black', 'Anniversary'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '51',
    name: 'Slip-On',
    brand: 'Vans',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Easy on, easy off with classic Vans style.',
    colors: ['Checkerboard', 'Black', 'True White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '52',
    name: 'ZX 2K Boost',
    brand: 'Adidas',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Retro-futuristic design with Boost cushioning.',
    colors: ['Core Black', 'Cloud White', 'Solar Red'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '53',
    name: 'Pegasus 39',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'unisex',
    isNew: true,
    description: 'The trusted workhorse with updated cushioning.',
    colors: ['Black/White', 'Navy', 'Wolf Grey'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '54',
    name: 'Gel-Venture 8',
    brand: 'ASICS',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'unisex',
    isNew: false,
    description: 'Trail running meets everyday comfort.',
    colors: ['Black/Yellow', 'Grey/Orange', 'Navy/Silver'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '55',
    name: 'RevolutionPro 3',
    brand: 'Nike',
    price: 4999,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop'
    ],
    category: 'sports',
    gender: 'unisex',
    isNew: false,
    description: 'Lightweight cushioning for everyday runs.',
    colors: ['Black/White', 'Navy', 'Grey'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '56',
    name: 'Instapump Fury',
    brand: 'Reebok',
    price: 13999,
    images: [
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Futuristic design with pump technology.',
    colors: ['Black/Neon', 'White/Blue', 'Grey/Orange'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '57',
    name: 'Puma Suede',
    brand: 'Puma',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Classic suede with iconic formstrip.',
    colors: ['Black/White', 'Navy/White', 'Red/White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '58',
    name: 'Air Huarache',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1448387473223-5c37445527e7?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Sock-like fit with distinctive heel cage.',
    colors: ['Triple Black', 'White/Black', 'Navy/White'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '59',
    name: 'RS-X',
    brand: 'Puma',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Bold design inspired by gaming culture.',
    colors: ['Black/Neon', 'White/Multi', 'Grey/Yellow'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '60',
    name: 'Falcon',
    brand: 'Adidas',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: '90s running aesthetic with modern comfort.',
    colors: ['Raw White', 'Core Black', 'Grey/Pink'],
    sizes: ['6', '7', '8', '9', '10', '11', '12']
  }
];

export const filterOptions = {
  gender: ['All', 'Men', 'Women', 'Unisex'],
  category: ['All', 'Sneakers', 'Sports', 'Lifestyle'],
  price: [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under ₹10,000', min: 0, max: 10000 },
    { label: '₹10,000 - ₹15,000', min: 10000, max: 15000 },
    { label: 'Above ₹15,000', min: 15000, max: Infinity }
  ],
  sort: [
    { label: 'Newest', value: 'newest' },
    { label: 'Price: Low to High', value: 'price-asc' },
    { label: 'Price: High to Low', value: 'price-desc' }
  ]
};
