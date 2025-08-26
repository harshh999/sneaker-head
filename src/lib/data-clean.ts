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
  // Men's Sneakers Collection (20 items)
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
      'https://images.unsplash.com/photo-1576087084971-07b2da80b0d5?w=800&h=600&fit=crop&q=80'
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
      'https://images.unsplash.com/photo-1600054800433-92100426ee93?w=800&h=600&fit=crop&q=80',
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
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800&h=600&fit=crop&q=80',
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
      'https://images.unsplash.com/photo-1595461233401-8c1c4cc5c947?w=800&h=600&fit=crop&q=80',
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

  // Women's Collection (20 items)
  {
    id: '21',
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
    id: '22',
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
    id: '23',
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
      'https://images.unsplash.com/photo-1595461233401-8c1c4cc5c947?w=800&h=600&fit=crop&q=80',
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
      'https://images.unsplash.com/photo-1600054800433-92100426ee93?w=800&h=600&fit=crop&q=80',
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
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800&h=600&fit=crop&q=80',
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
