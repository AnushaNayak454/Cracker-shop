import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Coupon.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // ========== USERS ==========
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@crackershop.com',
        password: 'admin123',
        role: 'admin',
        phone: '+91 98765 43210',
      },
      {
        name: 'Test Customer',
        email: 'test@crackershop.com',
        password: 'test123',
        role: 'customer',
        phone: '+91 87654 32109',
        addresses: [
          {
            name: 'Test Customer',
            phone: '+91 87654 32109',
            street: '123 Main Street',
            city: 'Chennai',
            state: 'Tamil Nadu',
            pincode: '600001',
            isDefault: true,
          },
        ],
      },
    ]);
    console.log('👤 Users seeded');

    // ========== CATEGORIES ==========
    const categories = await Category.create([
      {
        name: 'Sparklers',
        description: 'Hand-held sparklers that create beautiful showers of light. Perfect for all celebrations.',
        image: 'https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=400',
      },
      {
        name: 'Rockets',
        description: 'Sky-soaring rockets that burst into spectacular aerial displays with vibrant colors.',
        image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=400',
      },
      {
        name: 'Flower Pots',
        description: 'Ground-based fountains that shower colorful sparks upward in stunning patterns.',
        image: 'https://images.unsplash.com/photo-1514398695-8e613c05d706?w=400',
      },
      {
        name: 'Ground Spinners',
        description: 'Spinning fireworks that create mesmerizing circular patterns of light on the ground.',
        image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=400',
      },
      {
        name: 'Aerial Shells',
        description: 'Professional-grade aerial fireworks that create massive bursts of color in the sky.',
        image: 'https://images.unsplash.com/photo-1533230408708-8f9f91d1235a?w=400',
      },
      {
        name: 'Combo Packs',
        description: 'Curated assortments of our best-selling fireworks. Great value for family celebrations.',
        image: 'https://images.unsplash.com/photo-1481162854517-d5ce53bbc55e?w=400',
      },
    ]);
    console.log('📂 Categories seeded');

    // Helper to find category by name
    const catId = (name) => categories.find((c) => c.name === name)._id;

    // ========== PRODUCTS ==========
    await Product.create([
      // Sparklers
      {
        name: 'Premium Electric Sparklers',
        description: 'Extra bright electric sparklers with a clean burn and minimal smoke. Safe for indoor use. Burns for 90 seconds with a brilliant golden glow.',
        category: catId('Sparklers'),
        images: ['https://images.unsplash.com/photo-1498931299210-d53b0e4c1f15?w=600'],
        variants: [
          { type: 'Small Pack (10 pcs)', quantity: 10, price: 120, stock: 200 },
          { type: 'Family Pack (30 pcs)', quantity: 30, price: 299, stock: 150 },
          { type: 'Mega Pack (100 pcs)', quantity: 100, price: 899, stock: 80 },
        ],
        tags: ['best-seller', 'safe', 'indoor', 'diwali'],
        averageRating: 4.5,
        numReviews: 24,
      },
      {
        name: 'Rainbow Color Sparklers',
        description: 'Multi-color sparklers that change between 7 vibrant colors as they burn. A mesmerizing visual treat for kids and adults alike.',
        category: catId('Sparklers'),
        images: ['https://images.unsplash.com/photo-1551524164-687a55e5d826?w=600'],
        variants: [
          { type: 'Small Pack (10 pcs)', quantity: 10, price: 180, stock: 150 },
          { type: 'Family Pack (25 pcs)', quantity: 25, price: 399, stock: 100 },
        ],
        tags: ['colorful', 'kids', 'popular'],
        averageRating: 4.3,
        numReviews: 18,
      },
      {
        name: 'Giant Gold Sparklers 18"',
        description: 'Extra-long 18-inch sparklers that burn for over 2 minutes. Creates a stunning golden waterfall effect.',
        category: catId('Sparklers'),
        images: ['https://images.unsplash.com/photo-1482245294234-b3f2f8d5f1a4?w=600'],
        variants: [
          { type: 'Small Pack (5 pcs)', quantity: 5, price: 150, stock: 120 },
          { type: 'Family Pack (15 pcs)', quantity: 15, price: 399, stock: 90 },
          { type: 'Mega Pack (50 pcs)', quantity: 50, price: 1099, stock: 40 },
        ],
        tags: ['premium', 'long-lasting', 'wedding'],
        averageRating: 4.7,
        numReviews: 31,
      },

      // Rockets
      {
        name: 'Thunder Sky Rockets',
        description: 'Powerful rockets that soar 200ft into the air before bursting into a thunderous explosion of red and gold stars.',
        category: catId('Rockets'),
        images: ['https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=600'],
        variants: [
          { type: 'Small Pack (5 pcs)', quantity: 5, price: 350, stock: 100 },
          { type: 'Family Pack (12 pcs)', quantity: 12, price: 750, stock: 70 },
          { type: 'Mega Pack (25 pcs)', quantity: 25, price: 1399, stock: 40 },
        ],
        tags: ['loud', 'aerial', 'popular'],
        averageRating: 4.6,
        numReviews: 22,
      },
      {
        name: 'Whistling Rocket Barrage',
        description: 'High-pitched whistling rockets that scream into the sky before a colorful burst. Creates an amazing audio-visual experience.',
        category: catId('Rockets'),
        images: ['https://images.unsplash.com/photo-1529245019870-59b249281fd3?w=600'],
        variants: [
          { type: 'Small Pack (8 pcs)', quantity: 8, price: 280, stock: 90 },
          { type: 'Family Pack (20 pcs)', quantity: 20, price: 620, stock: 60 },
        ],
        tags: ['whistling', 'fun', 'diwali'],
        averageRating: 4.2,
        numReviews: 15,
      },
      {
        name: 'Multi-Stage Color Rockets',
        description: 'Advanced 3-stage rockets that release different color effects at each stage — green, blue, and red with a final golden crackle.',
        category: catId('Rockets'),
        images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600'],
        variants: [
          { type: 'Small Pack (3 pcs)', quantity: 3, price: 450, stock: 60 },
          { type: 'Family Pack (8 pcs)', quantity: 8, price: 999, stock: 35 },
        ],
        tags: ['premium', 'multi-stage', 'colorful'],
        averageRating: 4.8,
        numReviews: 12,
      },

      // Flower Pots
      {
        name: 'Golden Fountain Flower Pots',
        description: 'Classic flower pots that shoot golden sparks up to 8 feet high. Beautiful cascading fountain effect lasting 45 seconds.',
        category: catId('Flower Pots'),
        images: ['https://images.unsplash.com/photo-1514398695-8e613c05d706?w=600'],
        variants: [
          { type: 'Small Pack (5 pcs)', quantity: 5, price: 250, stock: 130 },
          { type: 'Family Pack (12 pcs)', quantity: 12, price: 550, stock: 90 },
          { type: 'Mega Pack (25 pcs)', quantity: 25, price: 999, stock: 50 },
        ],
        tags: ['classic', 'safe', 'family-friendly'],
        averageRating: 4.4,
        numReviews: 28,
      },
      {
        name: 'Rainbow Volcano Pots',
        description: 'Multi-color flower pots that erupt like a mini volcano, transitioning through 5 different colors with crackling effects.',
        category: catId('Flower Pots'),
        images: ['https://images.unsplash.com/photo-1508896694512-1eade558679c?w=600'],
        variants: [
          { type: 'Small Pack (3 pcs)', quantity: 3, price: 320, stock: 80 },
          { type: 'Family Pack (8 pcs)', quantity: 8, price: 720, stock: 50 },
        ],
        tags: ['colorful', 'crackling', 'popular'],
        averageRating: 4.5,
        numReviews: 19,
      },
      {
        name: 'Deluxe Mega Fountain',
        description: 'Premium oversized flower pot that creates a massive 12-foot fountain of silver and gold sparks with a thunderous finale.',
        category: catId('Flower Pots'),
        images: ['https://images.unsplash.com/photo-1521478706270-f2e33c203d95?w=600'],
        variants: [
          { type: 'Single', quantity: 1, price: 499, stock: 40 },
          { type: 'Pack of 3', quantity: 3, price: 1299, stock: 25 },
        ],
        tags: ['premium', 'mega', 'best-seller'],
        averageRating: 4.9,
        numReviews: 35,
      },

      // Ground Spinners
      {
        name: 'Chakra Ground Spinners',
        description: 'Classic spinning fireworks that whirl rapidly on the ground creating a hypnotic circle of colored sparks.',
        category: catId('Ground Spinners'),
        images: ['https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=600'],
        variants: [
          { type: 'Small Pack (10 pcs)', quantity: 10, price: 150, stock: 180 },
          { type: 'Family Pack (30 pcs)', quantity: 30, price: 380, stock: 120 },
          { type: 'Mega Pack (60 pcs)', quantity: 60, price: 680, stock: 60 },
        ],
        tags: ['classic', 'kids', 'safe'],
        averageRating: 4.1,
        numReviews: 20,
      },
      {
        name: 'LED Spinning Wheels',
        description: 'Pin-wheel fireworks that can be attached to a pole. Spins with brilliant multi-color effects and a long burn time.',
        category: catId('Ground Spinners'),
        images: ['https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=600'],
        variants: [
          { type: 'Small Pack (3 pcs)', quantity: 3, price: 280, stock: 70 },
          { type: 'Family Pack (8 pcs)', quantity: 8, price: 650, stock: 45 },
        ],
        tags: ['spinning', 'colorful', 'diwali'],
        averageRating: 4.3,
        numReviews: 14,
      },
      {
        name: 'Flying Saucer Spinners',
        description: 'Unique spinners that start on the ground and then lift off into the air while spinning, creating a UFO-like effect.',
        category: catId('Ground Spinners'),
        images: ['https://images.unsplash.com/photo-1498693313562-7a3d2d tried?w=600'],
        variants: [
          { type: 'Small Pack (5 pcs)', quantity: 5, price: 220, stock: 90 },
          { type: 'Family Pack (15 pcs)', quantity: 15, price: 580, stock: 55 },
        ],
        tags: ['unique', 'flying', 'fun'],
        averageRating: 4.6,
        numReviews: 11,
      },

      // Aerial Shells
      {
        name: 'Grand Finale Shell Box',
        description: 'Professional-grade aerial shells that light up the entire sky. Each shell bursts into a massive 50-meter display of color.',
        category: catId('Aerial Shells'),
        images: ['https://images.unsplash.com/photo-1533230408708-8f9f91d1235a?w=600'],
        variants: [
          { type: 'Small Box (6 shots)', quantity: 6, price: 1500, stock: 30 },
          { type: 'Grand Box (12 shots)', quantity: 12, price: 2799, stock: 15 },
        ],
        tags: ['premium', 'professional', 'grand'],
        averageRating: 4.9,
        numReviews: 8,
      },
      {
        name: 'Multicolor Cake Box 200 Shots',
        description: 'Rapid-fire cake box that launches 200 consecutive shots of colored stars into the sky. A spectacular 3-minute show.',
        category: catId('Aerial Shells'),
        images: ['https://images.unsplash.com/photo-1436891620584-47fd0e565afb?w=600'],
        variants: [
          { type: 'Standard (200 shots)', quantity: 1, price: 3500, stock: 20 },
          { type: 'Deluxe (500 shots)', quantity: 1, price: 7999, stock: 8 },
        ],
        tags: ['spectacular', 'long-duration', 'popular'],
        averageRating: 4.7,
        numReviews: 6,
      },
      {
        name: 'Sky Lantern Parachute Shells',
        description: 'Shells that burst in the sky and release glowing parachute flares that slowly descend, creating a magical floating light effect.',
        category: catId('Aerial Shells'),
        images: ['https://images.unsplash.com/photo-1498535263061-a37e6a6094c0?w=600'],
        variants: [
          { type: 'Pack of 5', quantity: 5, price: 899, stock: 45 },
          { type: 'Pack of 12', quantity: 12, price: 1899, stock: 25 },
        ],
        tags: ['magical', 'parachute', 'unique'],
        averageRating: 4.8,
        numReviews: 9,
      },

      // Combo Packs
      {
        name: 'Family Celebration Pack',
        description: 'Perfect starter pack for family celebrations. Includes sparklers, flower pots, ground spinners, and rockets — all in one box!',
        category: catId('Combo Packs'),
        images: ['https://images.unsplash.com/photo-1481162854517-d5ce53bbc55e?w=600'],
        variants: [
          { type: 'Standard (25 items)', quantity: 25, price: 1499, stock: 50 },
          { type: 'Premium (50 items)', quantity: 50, price: 2699, stock: 30 },
        ],
        tags: ['value', 'family', 'best-seller', 'diwali'],
        averageRating: 4.6,
        numReviews: 42,
      },
      {
        name: 'Grand Diwali Extravaganza',
        description: 'Our most popular festive combo. Loaded with premium rockets, aerial shells, flower pots, sparklers, and exclusive items.',
        category: catId('Combo Packs'),
        images: ['https://images.unsplash.com/photo-1533230408708-8f9f91d1235a?w=600'],
        variants: [
          { type: 'Gold Pack (75 items)', quantity: 75, price: 4999, stock: 20 },
          { type: 'Diamond Pack (150 items)', quantity: 150, price: 8999, stock: 10 },
        ],
        tags: ['premium', 'diwali', 'complete', 'best-seller'],
        averageRating: 4.8,
        numReviews: 37,
      },
      {
        name: 'Kids Special Fun Pack',
        description: 'Safe and fun fireworks specifically curated for children. Low noise, minimal smoke, and vibrant colors.',
        category: catId('Combo Packs'),
        images: ['https://images.unsplash.com/photo-1551524164-687a55e5d826?w=600'],
        variants: [
          { type: 'Small Pack (15 items)', quantity: 15, price: 699, stock: 80 },
          { type: 'Party Pack (35 items)', quantity: 35, price: 1399, stock: 45 },
        ],
        tags: ['kids', 'safe', 'low-noise', 'fun'],
        averageRating: 4.4,
        numReviews: 26,
      },
    ]);
    console.log('🎆 Products seeded (18 products)');

    // ========== COUPONS ==========
    await Coupon.create([
      {
        code: 'DIWALI20',
        discountType: 'percentage',
        discountValue: 20,
        minOrderAmount: 500,
        maxDiscount: 1000,
        usageLimit: 100,
        expiresAt: new Date('2027-12-31'),
      },
      {
        code: 'FLAT100',
        discountType: 'flat',
        discountValue: 100,
        minOrderAmount: 300,
        usageLimit: 200,
        expiresAt: new Date('2027-12-31'),
      },
      {
        code: 'MEGA500',
        discountType: 'flat',
        discountValue: 500,
        minOrderAmount: 3000,
        usageLimit: 50,
        expiresAt: new Date('2027-12-31'),
      },
    ]);
    console.log('🎟️  Coupons seeded');

    console.log('\n✨ Database seeded successfully!');
    console.log('📧 Admin: admin@crackershop.com / admin123');
    console.log('📧 Customer: test@crackershop.com / test123');
    console.log('🎟️  Coupons: DIWALI20, FLAT100, MEGA500');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDB();
