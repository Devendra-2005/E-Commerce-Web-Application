import bcrypt from 'bcryptjs';

// Pre-seeded Initial Data
export const initialCategories = [
  { _id: 'cat_1', name: 'Electronics', description: 'Gadgets, smartphones, and cutting-edge devices.' },
  { _id: 'cat_2', name: 'Wearables', description: 'Smartwatches, fitness bands, and wearable tech.' },
  { _id: 'cat_3', name: 'Audio', description: 'Premium noise-canceling headphones & speakers.' },
  { _id: 'cat_4', name: 'Apparel', description: 'Modern, minimalist street and activewear.' },
  { _id: 'cat_5', name: 'Accessories', description: 'Sleek backpacks, wallets, and tech accessories.' }
];

export const initialProducts = [
  {
    _id: 'prod_1',
    name: 'Aura Sound Pro Wireless ANC Headphones',
    description: 'Experience studio-grade acoustics, hybrid active noise cancellation, dynamic bass, and up to 40 hours of battery life with ultra-comfort memory foam earcups.',
    category: 'Audio',
    brand: 'AuraSound',
    price: 249.99,
    discountPrice: 199.99,
    stock: 25,
    rating: 4.8,
    sku: 'AUR-ANC-01',
    tags: ['wireless', 'noise-canceling', 'premium', 'bluetooth'],
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    ]
  },
  {
    _id: 'prod_2',
    name: 'Vortex Ultra Smartwatch Series 7',
    description: 'Track your bio-metrics in high fidelity. Features vibrant AMOLED display, SpO2 sensor, GPS routing, heart rate monitoring, and 50m water resistance.',
    category: 'Wearables',
    brand: 'VortexTech',
    price: 329.00,
    discountPrice: 289.00,
    stock: 18,
    rating: 4.9,
    sku: 'VOR-S7-BLK',
    tags: ['smartwatch', 'fitness', 'amoled', 'gps'],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80'
    ]
  },
  {
    _id: 'prod_3',
    name: 'HyperDrive M2 Portable SSD 2TB',
    description: 'Ultra-fast NVMe portable drive delivering read speeds up to 2000MB/s. Built in forged aluminum with IP65 water and dust resistance.',
    category: 'Electronics',
    brand: 'HyperDrive',
    price: 189.99,
    discountPrice: 159.99,
    stock: 40,
    rating: 4.7,
    sku: 'HYP-SSD-2TB',
    tags: ['storage', 'ssd', 'portable', 'fast'],
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=80'
    ]
  },
  {
    _id: 'prod_4',
    name: 'CyberBlade Mechanical Keyboard',
    description: 'Custom hot-swappable tactile RGB mechanical keyboard with PBT keycaps, gasket mount design, and triple connectivity options (Type-C, 2.4G, Bluetooth).',
    category: 'Electronics',
    brand: 'CyberGear',
    price: 139.50,
    discountPrice: 119.50,
    stock: 12,
    rating: 4.6,
    sku: 'CYB-KB-RGB',
    tags: ['gaming', 'keyboard', 'mechanical', 'rgb'],
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80'
    ]
  },
  {
    _id: 'prod_5',
    name: 'Minimalist Commuter Backpack 25L',
    description: 'Weatherproof cordura nylon backpack featuring dedicated 16-inch laptop compartment, hidden passport pocket, and ergonomic airflow back support.',
    category: 'Accessories',
    brand: 'UrbanCraft',
    price: 99.00,
    discountPrice: 79.00,
    stock: 30,
    rating: 4.8,
    sku: 'URB-BP-25L',
    tags: ['backpack', 'travel', 'waterproof', 'minimalist'],
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'
    ]
  },
  {
    _id: 'prod_6',
    name: 'Lumina Studio True Wireless Earbuds',
    description: 'Immersive sound with custom spatial audio drivers. Includes fast wireless charging case and dual beamforming microphones for crystal-clear calls.',
    category: 'Audio',
    brand: 'AuraSound',
    price: 149.00,
    discountPrice: 129.00,
    stock: 5,
    rating: 4.5,
    sku: 'AUR-TWS-PRO',
    tags: ['earbuds', 'wireless', 'audio', 'mic'],
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80'
    ]
  },
  {
    _id: 'prod_7',
    name: 'NeoTech 4K Ultra Curved Monitor 34"',
    description: '144Hz 1ms curved gaming monitor with HDR400, 99% sRGB color gamut, height adjustable stand, and integrated USB-C 65W charging.',
    category: 'Electronics',
    brand: 'NeoDisplay',
    price: 649.99,
    discountPrice: 579.99,
    stock: 8,
    rating: 4.9,
    sku: 'NEO-34-4K',
    tags: ['monitor', 'curved', '4k', '144hz'],
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80'
    ]
  },
  {
    _id: 'prod_8',
    name: 'Merino Wool Executive Overshirt',
    description: 'Premium Australian merino wool blend overshirt. Breathable, wrinkle-resistant, and tailored for effortless smart-casual layering.',
    category: 'Apparel',
    brand: 'AetherTailor',
    price: 120.00,
    discountPrice: 95.00,
    stock: 22,
    rating: 4.4,
    sku: 'AETH-SHIRT-M',
    tags: ['apparel', 'wool', 'shirt', 'men'],
    images: [
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&q=80'
    ]
  }
];

class InMemoryStore {
  constructor() {
    this.users = [];
    this.products = [...initialProducts];
    this.categories = [...initialCategories];
    this.carts = {}; // userId -> cart items
    this.orders = [];
    this.initDefaultUsers();
  }

  async initDefaultUsers() {
    const hashedAdminPassword = await bcrypt.hash('password123', 10);
    const hashedUserPassword = await bcrypt.hash('password123', 10);

    this.users = [
      {
        _id: 'usr_admin',
        name: 'System Admin',
        email: 'admin@store.com',
        password: hashedAdminPassword,
        role: 'admin',
        address: '100 Tech Plaza, Silicon Valley, CA 94025',
        phone: '+1 (555) 019-2831',
        profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
        createdAt: new Date().toISOString()
      },
      {
        _id: 'usr_customer',
        name: 'Alex Johnson',
        email: 'user@store.com',
        password: hashedUserPassword,
        role: 'customer',
        address: '742 Evergreen Terrace, Springfield, OR 97477',
        phone: '+1 (555) 432-1098',
        profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        createdAt: new Date().toISOString()
      }
    ];

    // Seed mock order
    this.orders = [
      {
        _id: 'ord_1001',
        user: 'usr_customer',
        userName: 'Alex Johnson',
        userEmail: 'user@store.com',
        items: [
          {
            product: this.products[0],
            quantity: 1,
            price: 199.99
          }
        ],
        totalAmount: 219.98, // including tax/shipping
        shippingAddress: {
          fullName: 'Alex Johnson',
          street: '742 Evergreen Terrace',
          city: 'Springfield',
          state: 'OR',
          zipCode: '97477',
          country: 'USA'
        },
        paymentMethod: 'Credit Card (Mock)',
        orderStatus: 'Shipped',
        isPaid: true,
        paidAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      }
    ];
  }
}

export const store = new InMemoryStore();
