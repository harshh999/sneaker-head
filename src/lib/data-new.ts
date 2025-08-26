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
  // Men's Sneakers (20 items)
  {
    id: '1',
    name: 'Air Max 270',
    brand: 'Nike',
    price: 12999,
    originalPrice: 14999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'The Nike Air Max 270 delivers visible cushioning under every step.',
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
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: true,
    description: 'The shoe that started it all.',
    colors: ['Black/Red', 'White/Black', 'Royal Blue'],
    sizes: ['7', '8', '9', '10', '11', '12', '13']
  },
  {
    id: '3',
    name: 'Air Force 1 Low',
    brand: 'Nike',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop&auto=format&q=80'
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
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1576087084971-07b2da80b0d5?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'Made with a series of recycled materials for ultimate comfort.',
    colors: ['Core Black', 'Cloud White', 'Navy'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '5',
    name: 'Dunk Low',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1586525198428-225f6f12cff5?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sneakers',
    gender: 'men',
    isNew: true,
    description: 'Classic basketball style with modern comfort.',
    colors: ['White/Black', 'University Blue', 'Chicago'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '6',
    name: 'Stan Smith',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Clean and simple with an enduring design.',
    colors: ['White/Green', 'White/Navy', 'All White'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '7',
    name: 'React Element 87',
    brand: 'Nike',
    price: 14999,
    originalPrice: 17999,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Translucent upper with React foam cushioning.',
    colors: ['Anthracite', 'Light Bone', 'Royal Tint'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '8',
    name: 'Chuck 70 High Top',
    brand: 'Converse',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Vintage canvas construction with modern comfort.',
    colors: ['Black', 'White', 'Red', 'Navy'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '9',
    name: 'Blazer Mid 77',
    brand: 'Nike',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Vintage basketball style with retro appeal.',
    colors: ['White/Black', 'White/Red', 'All Black'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '10',
    name: 'ZX 2K Boost',
    brand: 'Adidas',
    price: 12999,
    images: [
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Futuristic design with Boost technology.',
    colors: ['Core Black', 'Cloud White', 'Grey Two'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '11',
    name: 'Air Max 90',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1600181516847-6de2d6d0c8ec?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'The classic with waffle outsole and Max Air unit.',
    colors: ['White/Grey', 'Black/White', 'Infrared'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '12',
    name: 'Gel-Lyte III',
    brand: 'ASICS',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Split tongue design with GEL cushioning technology.',
    colors: ['Grey/Red', 'Navy/White', 'Black/Gold'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '13',
    name: 'Suede Classic',
    brand: 'Puma',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1580906853305-9b77adf8b60e?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Timeless suede construction with classic Puma styling.',
    colors: ['Red', 'Blue', 'Black', 'Grey'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '14',
    name: 'NMD_R1',
    brand: 'Adidas',
    price: 13999,
    images: [
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Nomad-inspired design with Boost midsole.',
    colors: ['Core Black', 'Sesame', 'Grey Five'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '15',
    name: 'Air Max 97',
    brand: 'Nike',
    price: 15999,
    images: [
      'https://images.unsplash.com/photo-1627225924765-552d49cf47ad?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1618677366787-d950ebb59273?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Bullet train-inspired design with full-length Air.',
    colors: ['Silver Bullet', 'Triple Black', 'White/Red'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '16',
    name: 'Old Skool',
    brand: 'Vans',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'Classic skate shoe with iconic side stripe.',
    colors: ['Black/White', 'Navy/White', 'Checkerboard'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '17',
    name: 'Air Zoom Pegasus 39',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'Responsive Zoom Air unit for daily running.',
    colors: ['Black/White', 'Royal Blue', 'Wolf Grey'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '18',
    name: 'Fresh Foam 1080v12',
    brand: 'New Balance',
    price: 14999,
    images: [
      'https://images.unsplash.com/photo-1584735175097-719d848f8449?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sports',
    gender: 'men',
    isNew: true,
    description: 'Maximum cushioning for long-distance comfort.',
    colors: ['Black/White', 'Navy/Grey', 'White/Blue'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '19',
    name: 'Cortez',
    brand: 'Nike',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: false,
    description: 'The first track shoe with herringbone outsole.',
    colors: ['White/Red/Blue', 'Black/White', 'Leather White'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '20',
    name: 'Yeezy Boost 350 V2',
    brand: 'Adidas',
    price: 22999,
    originalPrice: 25999,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1600054800747-be294a6a0d26?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'men',
    isNew: true,
    description: 'Kanye West designed Primeknit upper with Boost sole.',
    colors: ['Zebra', 'Cream White', 'Static'],
    sizes: ['7', '8', '9', '10', '11', '12']
  },

  // Women's Sneakers (20 items)
  {
    id: '21',
    name: 'React Infinity Run',
    brand: 'Nike',
    price: 13499,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: false,
    description: 'A soft, smooth ride designed to help keep you running.',
    colors: ['Pink', 'Purple', 'White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '22',
    name: 'Air Max 97 Women',
    brand: 'Nike',
    price: 15999,
    originalPrice: 18999,
    images: [
      'https://images.unsplash.com/photo-1600054800747-be294a6a0d26?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Shimmering upper with full-length visible Air.',
    colors: ['Rose Gold', 'Silver', 'Pink'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '23',
    name: 'Ultraboost 22 Women',
    brand: 'Adidas',
    price: 17999,
    images: [
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: true,
    description: 'Women-specific fit with responsive Boost cushioning.',
    colors: ['Cloud White', 'Core Black', 'Chalk White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '24',
    name: 'Air Force 1 Shadow',
    brand: 'Nike',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Double-layered design with exaggerated features.',
    colors: ['White/Pink', 'Pale Ivory', 'Black/White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '25',
    name: 'Stan Smith Women',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Clean and simple design with premium leather.',
    colors: ['White/Green', 'White/Pink', 'All White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '26',
    name: 'Dunk Low Women',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1586525198428-225f6f12cff5?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Classic basketball silhouette with vibrant colorways.',
    colors: ['Pink/White', 'Purple/White', 'Orange/White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '27',
    name: 'Chuck 70 High Women',
    brand: 'Converse',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Premium canvas with enhanced cushioning.',
    colors: ['Pink', 'White', 'Black', 'Pastel Blue'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '28',
    name: 'Air Max 270 Women',
    brand: 'Nike',
    price: 12999,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Large Air unit with sleek lifestyle design.',
    colors: ['Rose Gold', 'White/Pink', 'Purple/White'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '29',
    name: 'Gel-Kayano 29',
    brand: 'ASICS',
    price: 16999,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: true,
    description: 'Stability and comfort for long distance running.',
    colors: ['Pink/Grey', 'Blue/White', 'Black/Rose'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '30',
    name: 'NMD_R1 Women',
    brand: 'Adidas',
    price: 13999,
    images: [
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Street-ready style with Boost technology.',
    colors: ['Pink/White', 'Grey/Pink', 'White/Purple'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '31',
    name: 'Air Jordan 1 Low Women',
    brand: 'Nike',
    price: 14999,
    images: [
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Low-top version of the basketball legend.',
    colors: ['White/Pink', 'Purple/White', 'Court Purple'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '32',
    name: 'Fresh Foam X 1080v12',
    brand: 'New Balance',
    price: 14999,
    images: [
      'https://images.unsplash.com/photo-1584735175097-719d848f8449?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sports',
    gender: 'women',
    isNew: true,
    description: 'Plush cushioning for maximum comfort.',
    colors: ['Pink/White', 'Purple/Grey', 'White/Silver'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '33',
    name: 'Blazer Mid 77 Women',
    brand: 'Nike',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Vintage basketball aesthetic with modern appeal.',
    colors: ['White/Pink', 'White/Purple', 'Pastel Yellow'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '34',
    name: 'Old Skool Women',
    brand: 'Vans',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Classic skate shoe in women-specific colorways.',
    colors: ['Pink/White', 'Lavender', 'Black/Pink'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '35',
    name: 'Suede Classic Women',
    brand: 'Puma',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1580906853305-9b77adf8b60e?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Soft suede with feminine color palette.',
    colors: ['Pink', 'Lavender', 'Peach', 'Mint'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '36',
    name: 'Air Max 90 Women',
    brand: 'Nike',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1600181516847-6de2d6d0c8ec?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Iconic waffle outsole meets Air Max cushioning.',
    colors: ['White/Pink', 'Rose Gold', 'Pastel Pack'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '37',
    name: 'Cortez Women',
    brand: 'Nike',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Retro running silhouette with classic styling.',
    colors: ['White/Pink', 'Rose Gold', 'Pale Ivory'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '38',
    name: 'React Element 55',
    brand: 'Nike',
    price: 12999,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Simplified React Element with sleek design.',
    colors: ['Pink/White', 'Purple Gradient', 'Pastel Blue'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '39',
    name: 'ZX 2K Boost Women',
    brand: 'Adidas',
    price: 12999,
    images: [
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: true,
    description: 'Futuristic aesthetic with Boost comfort.',
    colors: ['Pink/White', 'Purple/Black', 'Mint/Grey'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },
  {
    id: '40',
    name: 'Gel-Lyte III Women',
    brand: 'ASICS',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'women',
    isNew: false,
    description: 'Split-tongue design with feminine touches.',
    colors: ['Pink/Grey', 'Lavender/White', 'Rose/Gold'],
    sizes: ['5', '6', '7', '8', '9', '10']
  },

  // Unisex Sneakers (20 items)
  {
    id: '41',
    name: 'Chuck Taylor All Star',
    brand: 'Converse',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'The original basketball shoe, now a timeless classic.',
    colors: ['Red', 'Black', 'White', 'Navy'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '42',
    name: 'Air Force 1 Unisex',
    brand: 'Nike',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'sneakers',
    gender: 'unisex',
    isNew: false,
    description: 'The classic white-on-white basketball shoe.',
    colors: ['Triple White', 'All Black', 'White/Black'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '43',
    name: 'Stan Smith Unisex',
    brand: 'Adidas',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Minimalist tennis shoe design.',
    colors: ['White/Green', 'White/Navy', 'All White'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '44',
    name: 'Old Skool Unisex',
    brand: 'Vans',
    price: 5999,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Skate shoe with signature side stripe.',
    colors: ['Black/White', 'Navy/White', 'Checkerboard'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '45',
    name: 'Gazelle',
    brand: 'Adidas',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1580906853305-9b77adf8b60e?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Vintage soccer-inspired silhouette.',
    colors: ['Navy', 'Green', 'Burgundy', 'Grey'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '46',
    name: 'Court Vision Low',
    brand: 'Nike',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Basketball-inspired design with modern comfort.',
    colors: ['White/Black', 'All White', 'Navy/White'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '47',
    name: 'Authentic',
    brand: 'Vans',
    price: 4999,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Simple lace-up with metal eyelets.',
    colors: ['True White', 'Black', 'Navy', 'Red'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '48',
    name: 'Classic Leather',
    brand: 'Reebok',
    price: 7999,
    images: [
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Soft garment leather with EVA midsole.',
    colors: ['White', 'Black', 'Navy', 'Grey'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '49',
    name: 'One Star',
    brand: 'Converse',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Suede upper with iconic star logo.',
    colors: ['Black', 'White', 'Green', 'Purple'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '50',
    name: 'Club C 85',
    brand: 'Reebok',
    price: 6999,
    images: [
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Clean tennis aesthetic with die-cut EVA midsole.',
    colors: ['White/Green', 'White/Navy', 'All White'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '51',
    name: 'Campus 80s',
    brand: 'Adidas',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1580906853305-9b77adf8b60e?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Retro basketball shoe with suede upper.',
    colors: ['Grey', 'Navy', 'Green', 'Burgundy'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '52',
    name: 'Killshot 2',
    brand: 'Nike',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Retro tennis shoe with gum rubber outsole.',
    colors: ['White/Navy', 'White/Green', 'Off White'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '53',
    name: 'Slip-On',
    brand: 'Vans',
    price: 5499,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Easy slip-on design with elastic side accents.',
    colors: ['Checkerboard', 'Black', 'Navy', 'White'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '54',
    name: 'Chuck 70 Low',
    brand: 'Converse',
    price: 6499,
    images: [
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Premium version of the classic All Star.',
    colors: ['Black', 'White', 'Navy', 'Parchment'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '55',
    name: 'Superstar',
    brand: 'Adidas',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1580906853305-9b77adf8b60e?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Iconic shell toe with three stripes.',
    colors: ['White/Black', 'All White', 'Core Black'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '56',
    name: 'Blazer Low 77',
    brand: 'Nike',
    price: 8999,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Low-top version of the vintage basketball classic.',
    colors: ['White/Black', 'White/Red', 'All White'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '57',
    name: 'Mexico 66',
    brand: 'Onitsuka Tiger',
    price: 11999,
    images: [
      'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Retro running shoe with iconic Tiger stripes.',
    colors: ['White/Blue', 'Yellow/Black', 'White/Red'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '58',
    name: 'Forum Low',
    brand: 'Adidas',
    price: 9999,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1580906853305-9b77adf8b60e?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Basketball heritage with premium leather construction.',
    colors: ['White/Blue', 'All White', 'White/Green'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '59',
    name: 'Era',
    brand: 'Vans',
    price: 5499,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: false,
    description: 'Skate shoe with padded collar and signature waffle outsole.',
    colors: ['Black/White', 'Navy/White', 'Red/White'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: '60',
    name: 'RS-X',
    brand: 'Puma',
    price: 10999,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&h=600&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1580906853305-9b77adf8b60e?w=800&h=600&fit=crop&auto=format&q=80'
    ],
    category: 'lifestyle',
    gender: 'unisex',
    isNew: true,
    description: 'Chunky silhouette with bold colorway combinations.',
    colors: ['White/Red/Blue', 'Black/Yellow', 'Grey/Pink'],
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12']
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
