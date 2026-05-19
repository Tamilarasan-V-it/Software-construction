require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const Category = require('./models/Category');

const defaultCategories = [
  { name: 'Sofas',     slug: 'sofas',    icon: '🛌' },
  { name: 'Chairs',    slug: 'chairs',   icon: '🪑' },
  { name: 'Tables',    slug: 'tables',   icon: '🪨' },
  { name: 'Beds',      slug: 'beds',     icon: '🛏️' },
  { name: 'Storage',   slug: 'storage',  icon: '📦' },
  { name: 'Lighting',  slug: 'lighting', icon: '💡' },
];

const products = [
  // Sofas
  {
    name: 'Oslo Velvet Sofa',
    description: 'Sink into luxury with the Oslo Velvet Sofa. Crafted with premium gray velvet upholstery and elegant gold-finished metal legs, this sofa combines Scandinavian simplicity with modern glamour. Features high-density foam cushioning for ultimate comfort and a sturdy hardwood frame for lasting durability. Perfect for contemporary living rooms.',
    price: 89999,
    category: 'sofas',
    image: '/images/sofa_modern.png',
    rating: 4.8,
    stock: 15,
    featured: true,
    material: 'Velvet & Metal',
    color: 'Gray'
  },
  {
    name: 'Milano Leather Sectional',
    description: 'The Milano Leather Sectional redefines modern living with its clean lines and premium Italian leather. This L-shaped sectional features adjustable headrests, deep seating, and a built-in chaise lounge. The chrome-finished steel base adds a sleek, contemporary touch.',
    price: 199999,
    category: 'sofas',
    image: '/images/sofa_modern.png',
    rating: 4.9,
    stock: 8,
    featured: true,
    material: 'Italian Leather',
    color: 'Charcoal'
  },
  {
    name: 'Napa Linen Loveseat',
    description: 'Cozy and charming, the Napa Linen Loveseat is perfect for intimate spaces. Made from breathable European linen with feather-blend cushions for cloud-like comfort. Its compact design fits perfectly in apartments and reading nooks.',
    price: 64999,
    category: 'sofas',
    image: '/images/sofa_modern.png',
    rating: 4.5,
    stock: 22,
    featured: false,
    material: 'Linen',
    color: 'Cream'
  },
  // Chairs
  {
    name: 'Copenhagen Dining Chair',
    description: 'A timeless mid-century masterpiece. The Copenhagen Dining Chair features a solid oak frame with a beautifully hand-woven paper cord seat. Each chair is individually crafted to showcase the natural grain and warmth of Scandinavian oak. Stackable design for easy storage.',
    price: 24999,
    category: 'chairs',
    image: '/images/chair_dining.png',
    rating: 4.7,
    stock: 40,
    featured: true,
    material: 'Oak Wood',
    color: 'Natural Oak'
  },
  {
    name: 'Eames Lounge Replica',
    description: 'Inspired by the iconic mid-century design, this premium lounge chair features molded plywood shells with genuine leather cushioning. Complete with matching ottoman. The swivel base provides 360-degree rotation for ultimate relaxation.',
    price: 129999,
    category: 'chairs',
    image: '/images/chair_dining.png',
    rating: 4.9,
    stock: 12,
    featured: true,
    material: 'Leather & Plywood',
    color: 'Walnut Brown'
  },
  {
    name: 'Aria Accent Chair',
    description: 'Make a statement with the Aria Accent Chair. Featuring a sculptural silhouette with curved arms and tapered brass legs. Upholstered in rich emerald velvet that catches the light beautifully. A perfect accent piece for any room.',
    price: 39999,
    category: 'chairs',
    image: '/images/chair_dining.png',
    rating: 4.6,
    stock: 25,
    featured: false,
    material: 'Velvet & Brass',
    color: 'Emerald'
  },
  // Tables
  {
    name: 'Carrara Marble Coffee Table',
    description: 'Elevate your living space with the Carrara Marble Coffee Table. Featuring a genuine Italian Carrara marble top with natural veining, supported by a sculptural brushed brass base. Each piece is unique due to the natural characteristics of the marble.',
    price: 69999,
    category: 'tables',
    image: '/images/table_coffee.png',
    rating: 4.8,
    stock: 18,
    featured: true,
    material: 'Marble & Brass',
    color: 'White Marble'
  },
  {
    name: 'Kyoto Dining Table',
    description: 'Inspired by Japanese minimalism, the Kyoto Dining Table features a solid walnut top with live edges, showcasing the natural beauty of the wood. Seats 6-8 comfortably. The geometric black steel base provides industrial contrast.',
    price: 149999,
    category: 'tables',
    image: '/images/table_coffee.png',
    rating: 4.7,
    stock: 10,
    featured: false,
    material: 'Walnut & Steel',
    color: 'Dark Walnut'
  },
  {
    name: 'Luna Side Table',
    description: 'A delicate crescent-shaped side table in brushed gold with a tempered glass top. The Luna Side Table adds a touch of celestial elegance to any corner. Perfect for holding a lamp, books, or a cup of tea.',
    price: 19999,
    category: 'tables',
    image: '/images/table_coffee.png',
    rating: 4.4,
    stock: 35,
    featured: false,
    material: 'Glass & Gold Metal',
    color: 'Gold'
  },
  // Beds
  {
    name: 'Haven Platform Bed',
    description: 'Transform your bedroom into a sanctuary with the Haven Platform Bed. Features a tall, deeply tufted headboard in charcoal performance fabric. The low-profile platform design eliminates the need for a box spring. King size with integrated slat system.',
    price: 139999,
    category: 'beds',
    image: '/images/bed_luxury.png',
    rating: 4.9,
    stock: 10,
    featured: true,
    material: 'Performance Fabric',
    color: 'Charcoal'
  },
  {
    name: 'Nordic Oak Bed Frame',
    description: 'Clean Scandinavian design meets sustainable craftsmanship. The Nordic Oak Bed Frame is made from FSC-certified solid oak with oil finish. Features a floating design that creates a sense of lightness and airiness in your bedroom.',
    price: 99999,
    category: 'beds',
    image: '/images/bed_luxury.png',
    rating: 4.6,
    stock: 14,
    featured: false,
    material: 'Solid Oak',
    color: 'Light Oak'
  },
  {
    name: 'Cloud Canopy Bed',
    description: 'Dreamy and romantic, the Cloud Canopy Bed features a sleek metal frame with a dramatic canopy structure in matte black. Pair with sheer drapes for an ethereal look. Queen size compatible with standard mattresses.',
    price: 179999,
    category: 'beds',
    image: '/images/bed_luxury.png',
    rating: 4.8,
    stock: 6,
    featured: true,
    material: 'Steel & Fabric',
    color: 'Matte Black'
  },
  // Storage
  {
    name: 'Atlas Open Bookshelf',
    description: 'Industrial meets elegant in the Atlas Open Bookshelf. Featuring five spacious shelves in rich walnut wood supported by a geometric black metal frame. Perfect for displaying books, art, and collectibles. Easy assembly required.',
    price: 49999,
    category: 'storage',
    image: '/images/bookshelf_modern.png',
    rating: 4.5,
    stock: 20,
    featured: true,
    material: 'Walnut & Metal',
    color: 'Walnut'
  },
  {
    name: 'Zen Media Console',
    description: 'Minimize cable clutter with the Zen Media Console. Features a clean-lined design with slatted front doors, cable management system, and adjustable shelving. Made from sustainable mango wood with a natural finish.',
    price: 59999,
    category: 'storage',
    image: '/images/bookshelf_modern.png',
    rating: 4.6,
    stock: 16,
    featured: false,
    material: 'Mango Wood',
    color: 'Natural'
  },
  // Lighting
  {
    name: 'Aurora Pendant Light',
    description: 'Illuminate your space with the Aurora Pendant Light. A stunning brass fixture with a frosted glass globe that casts a warm, ambient glow. Adjustable cord length allows for perfect positioning over dining tables, kitchen islands, or entryways.',
    price: 17999,
    category: 'lighting',
    image: '/images/lamp_pendant.png',
    rating: 4.7,
    stock: 30,
    featured: true,
    material: 'Brass & Glass',
    color: 'Brushed Brass'
  },
  {
    name: 'Lumière Floor Lamp',
    description: 'The Lumière Floor Lamp brings architectural lighting to your living space. Features an arched brushed nickel stem with a weighted marble base and linen drum shade. Three-way switch for versatile lighting levels.',
    price: 29999,
    category: 'lighting',
    image: '/images/lamp_pendant.png',
    rating: 4.5,
    stock: 22,
    featured: false,
    material: 'Nickel & Marble',
    color: 'Silver'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Seed products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products successfully!`);

    // Seed categories
    await Category.deleteMany({});
    await Category.insertMany(defaultCategories);
    console.log(`✅ Seeded ${defaultCategories.length} categories!`);

    // Seed admin user
    const existingAdmin = await User.findOne({ email: 'admin@luxe.com' });
    if (!existingAdmin) {
      await User.create({
        name: 'Admin',
        email: 'admin@luxe.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('✅ Admin user created: admin@luxe.com / admin123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
