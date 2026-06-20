/**
 * Specialty Coffee & Espresso Webshop Product Data
 */

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: 'beans' | 'capsules' | 'equipment';
  roast: 'light' | 'medium' | 'dark' | null;
  origin: string;
  process?: string;
  elevation?: string;
  tastingNotes?: string[];
  images: string[];
  sizes: string[];
  grinds: string[];
  popular: boolean;
  stock: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'monolith-espresso',
    name: 'Monolith Espresso Blend',
    tagline: 'Deep, rich, and velvet chocolate signature blend',
    description: 'Our signature house espresso, developed over years of meticulous sensory calibration. The Monolith Blend features deep undertones of dark cocoa, creamy hazelnut, and a sweet, lingering brown sugar finish. Complex enough for espresso enthusiasts, yet rich enough to cut through milk beautifully.',
    price: 19.50,
    rating: 4.9,
    reviewsCount: 142,
    category: 'beans',
    roast: 'medium',
    origin: 'Colombia & Brazil Blend',
    process: 'Pulped Natural & Washed',
    elevation: '1,200m - 1,650m',
    tastingNotes: ['Dark Cocoa', 'Toasted Hazelnut', 'Brown Sugar', 'Cherry-like Acidity'],
    images: [
      '/src/assets/images/coffee_bag_monolith_1781955508841.jpg',
      '/src/assets/images/espresso_pour_1781955548812.jpg'
    ],
    sizes: ['250g', '500g', '1kg'],
    grinds: ['Whole Bean', 'Espresso', 'Filter / Moka Pot', 'French Press'],
    popular: true,
    stock: 24
  },
  {
    id: 'colombia-geisha',
    name: 'Colombia Geisha Grand Reserve',
    tagline: 'Floral fragrance, jasmine, and sparkling bergamot notes',
    description: 'An exceptional lot of rare Geisha variety coffee sourced from the steep misty hills of Huila, Colombia. Sourced via direct trade, this coffee undergoes a meticulous 36-hour slow fermentation process, dry-hulled to perfection. Bold floral aromas and juicy tropical notes make this a masterclass in single-origin elegance.',
    price: 38.00,
    rating: 5.0,
    reviewsCount: 48,
    category: 'beans',
    roast: 'light',
    origin: 'Huila, Colombia',
    process: '36-hour Anaerobic Washed',
    elevation: '1,850m - 1,950m',
    tastingNotes: ['Jasmine Blossom', 'Bergamot Citrus', 'Stone Fruit', 'White Honey'],
    images: [
      '/src/assets/images/coffee_bag_geisha_1781955521609.jpg',
      '/src/assets/images/hero_coffee_brewing_1781955495099.jpg'
    ],
    sizes: ['250g', '500g'],
    grinds: ['Whole Bean', 'Filter / Hand-Drip', 'Chemex'],
    popular: true,
    stock: 12
  },
  {
    id: 'ethiopia-yirgacheffe',
    name: 'Ethiopia Yirgacheffe G1',
    tagline: 'Vibrant blueberry, lavender, and pristine lemon zest',
    description: 'Harvested from smallholder plots in the iconic Yirgacheffe highlands, these Grade 1 heirloom beans represent the pinnacle of vibrant, natural-process coffees. Sun-dried on elevated African raised beds, it is incredibly fragrant, bursting with ripe berry fruitiness and refined black tea complexity.',
    price: 22.00,
    rating: 4.8,
    reviewsCount: 89,
    category: 'beans',
    roast: 'light',
    origin: 'Kochere District, Yirgacheffe',
    process: 'Natural (Sun-dried)',
    elevation: '1,900m - 2,100m',
    tastingNotes: ['Blueberry Jam', 'Lavender', 'Meyer Lemon', 'Black Tea Finish'],
    // Use high-quality placeholder for auxiliary product
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
      '/src/assets/images/hero_coffee_brewing_1781955495099.jpg'
    ],
    sizes: ['250g', '500g', '1kg'],
    grinds: ['Whole Bean', 'Filter / Hand-Drip', 'Espresso', 'Aeropress'],
    popular: false,
    stock: 18
  },
  {
    id: 'sumatra-mandheling',
    name: 'Sumatra Gayo Forest Dark',
    tagline: 'Bold, smoky cedar, black pepper, and dark dark molasses',
    description: 'For lovers of rich body and deep, foresty undertones. Grown in the Gayo Highlands of Sumatra, this shade-grown coffee is wet-hulled (Giling Basah), giving it an incredibly heavy body, extremely low acidity, and thick, lingering herbal-sweetness, reminiscent of pipe tobacco and licorice devotions.',
    price: 20.50,
    rating: 4.7,
    reviewsCount: 76,
    category: 'beans',
    roast: 'dark',
    origin: 'Aceh Gayo Highlands, Sumatra',
    process: 'Wet Hulled (Giling Basah)',
    elevation: '1,300m - 1,500m',
    tastingNotes: ['Cedar & Pine', 'Dark Molasses', 'Black Pepper', 'Smoky Cacao'],
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['250g', '500g', '1kg'],
    grinds: ['Whole Bean', 'French Press', 'Espresso', 'Filter / Moka Pot'],
    popular: false,
    stock: 32
  },
  {
    id: 'capsules-crest',
    name: 'Crest Reserve Espresso Capsules',
    tagline: 'Elegant roast intensity for flawless morning quickness',
    description: 'Premium Espresso blend vacuum-sealed in carbon-neutral aluminum capsules. Carefully roasted and packed to capture the sweet crema and round dark chocolate body of our legendary espresso blends. Fully compatible with Nespresso Original equipment.',
    price: 12.00,
    rating: 4.6,
    reviewsCount: 54,
    category: 'capsules',
    roast: 'medium',
    origin: 'Brazil & Central America Blend',
    process: 'Washed CO2 Decaffeination & Pulped Natural',
    tastingNotes: ['Milk Chocolate', 'Toffee Honey', 'Roast Hazelnut'],
    images: [
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['10 Pod Pack', '30 Pod Pack', '50 Pod Pack'],
    grinds: ['Capsule Pod Only'],
    popular: true,
    stock: 50
  },
  {
    id: 'capsules-single-origin',
    name: 'Dawn Glow Organic Espresso Pods',
    tagline: 'Fruity brightness in a convenient pod format',
    description: 'Our certified organic single-origin Ethiopian coffee, carefully ground and optimized for rich extraction in compostable pods. Delicate citrus floral elements preserved through light-medium roasting, offering a sparkling modern cafe standard espresso at the push of a button.',
    price: 14.50,
    rating: 4.7,
    reviewsCount: 31,
    category: 'capsules',
    roast: 'light',
    origin: 'Sidama Region, Ethiopia',
    process: 'Organic Washed',
    tastingNotes: ['Citrus Zest', 'Floral Honey', 'Sweet Apricot'],
    images: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['10 Pod Pack', '30 Pod Pack'],
    grinds: ['Capsule Pod Only'],
    popular: false,
    stock: 35
  },
  {
    id: 'gooseneck-kettle',
    name: 'The Artisan Gooseneck Electric Kettle',
    tagline: 'Precision flow rate control with digital temperature tracking',
    description: 'A masterpiece of pour-over control. Features a flawlessly balanced counterweighted handle, a laser-cut gooseneck spout for an exceptionally steady water flow, and a sleek matte-black base with real-time temperature selection down to the exact degree. Crafted in pristine stainless steel with an oak hardwood lid handle.',
    price: 165.00,
    rating: 4.9,
    reviewsCount: 112,
    category: 'equipment',
    roast: null,
    origin: 'Crafted in Tokyo, Japan',
    tastingNotes: ['Double-wall insulation', 'Matte Black finish', 'Oak wood accents', 'Hold temperature feature'],
    images: [
      'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['0.9 Liters'],
    grinds: ['N/A'],
    popular: true,
    stock: 8
  },
  {
    id: 'manual-grinder',
    name: 'Ascent Titanium Manual Coffee Grinder',
    tagline: 'Precision dual-bearing design with CNC-cut steel heptagonal burrs',
    description: 'Anodized aluminum hand grinder for genuine coffee perfectionists. Equipped with state-of-the-art dual-bearing alignment to deliver unparalleled grind size distribution consistency. The heptagonal titanium-coated premium steel burrs effortlessly glide through light single-origins with minimal hand resistance.',
    price: 135.00,
    rating: 4.9,
    reviewsCount: 65,
    category: 'equipment',
    roast: null,
    origin: 'CNC-Machined',
    tastingNotes: ['Heptagonal Titanium Burrs', '48 Click Settings', 'Magnetic catcher handle'],
    images: [
      'https://images.unsplash.com/photo-1508737351111-407edc402422?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['30g Capacity'],
    grinds: ['N/A'],
    popular: false,
    stock: 14
  }
];
