export const USD_TO_PKR_RATE = 278;
export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_SHIPPING_FEE = 250;

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Hyderabad'
];

export const PROMO_CODES = {
  PAK10: { discountPercent: 10, label: '10% Off (PAK10)' },
  BAZAAR15: { discountPercent: 15, label: '15% Off (BAZAAR15)' }
};

export const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Everyday Backpack',
    price: 109.95,
    description: 'Your perfect pack for everyday use and university commutes. Stash your laptop (up to 15 inches) in the padded sleeve with durable water-resistant fabric.',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    rating: { rate: 4.5, count: 120 }
  },
  {
    id: 2,
    title: 'Mens Casual Premium Slim Fit Cotton T-Shirt',
    price: 22.3,
    description: 'Slim-fitting style, contrast raglan long sleeve, breathable cotton jersey for soft and comfortable everyday wear.',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
    rating: { rate: 4.1, count: 259 }
  },
  {
    id: 3,
    title: 'John Hardy Legends Naga Gold & Silver Bracelet',
    price: 69.5,
    description: 'Inspired by timeless artisan metalwork, handcrafted with a sleek clasp and balanced weight for formal and casual occasions.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg',
    rating: { rate: 4.6, count: 400 }
  },
  {
    id: 4,
    title: 'WD 2TB Elements Portable External Hard Drive',
    price: 64.0,
    description: 'USB 3.0 and USB 2.0 compatibility with fast data transfers and high capacity storage for backups, projects, and media.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg',
    rating: { rate: 4.3, count: 203 }
  },
  {
    id: 5,
    title: 'Samsung 49-Inch Curved QLED Gaming Monitor',
    price: 299.99,
    description: 'Ultra-wide curved display with 144Hz refresh rate, vivid Quantum Dot color accuracy, and ergonomic adjustable stand.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_.jpg',
    rating: { rate: 4.7, count: 140 }
  },
  {
    id: 6,
    title: 'BIYLACLESEN Women 3-in-1 Winter Jacket',
    price: 56.99,
    description: 'Warm detachable fleece liner with windproof outer shell, zippered pockets, and adjustable hood for northern Pakistan winters.',
    category: "women's clothing",
    image: 'https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg',
    rating: { rate: 4.2, count: 235 }
  }
];

export function convertToPKR(usdPrice) {
  return Math.round(Number(usdPrice) * USD_TO_PKR_RATE);
}

export const formatPKR = (amount) => {
  return 'Rs. ' + new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0
  }).format(Math.round(amount));
};

export const formatCategory = (cat) => {
  if (!cat) return '';
  if (cat.toLowerCase() === 'jewelery') return 'Jewelry';
  return cat
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};
