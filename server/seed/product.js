
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/product.model");

const products = [
  // Electronics
  {
    name: "Wireless Headphones",
    description: "Premium wireless headphones with deep bass, clear sound and comfortable ear cushions.",
    price: 2499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30a?w=600",
    stock: 25,
    brand: "Sony",
    ratings: 4.5,
  },
  {
    name: "Smart Watch",
    description: "Modern smartwatch with fitness tracking, heart rate monitoring and notifications.",
    price: 3499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    stock: 20,
    brand: "Noise",
    ratings: 4.3,
  },
  {
    name: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker with powerful sound and long battery life.",
    price: 1799,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    stock: 30,
    brand: "JBL",
    ratings: 4.4,
  },
  {
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse suitable for office work and everyday use.",
    price: 799,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
    stock: 40,
    brand: "Logitech",
    ratings: 4.2,
  },
  {
    name: "Mechanical Keyboard",
    description: "Responsive mechanical keyboard designed for comfortable typing and gaming.",
    price: 2299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    stock: 15,
    brand: "Redragon",
    ratings: 4.6,
  },

  // Fashion
  {
    name: "Classic Denim Jacket",
    description: "Stylish denim jacket suitable for casual everyday outfits.",
    price: 1999,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    stock: 18,
    brand: "Roadster",
    ratings: 4.3,
  },
  {
    name: "Casual White T-Shirt",
    description: "Comfortable cotton T-shirt with a clean and minimal design.",
    price: 599,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    stock: 50,
    brand: "H&M",
    ratings: 4.1,
  },
  {
    name: "Running Sneakers",
    description: "Lightweight sneakers designed for walking, running and everyday comfort.",
    price: 2799,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    stock: 22,
    brand: "Nike",
    ratings: 4.5,
  },
  {
    name: "Women's Handbag",
    description: "Elegant everyday handbag with a spacious interior and modern design.",
    price: 1599,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    stock: 16,
    brand: "Lavie",
    ratings: 4.2,
  },
  {
    name: "Casual Hoodie",
    description: "Soft and comfortable hoodie for casual wear and cooler days.",
    price: 1299,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
    stock: 28,
    brand: "Puma",
    ratings: 4.4,
  },

  // Accessories
  {
    name: "Classic Wrist Watch",
    description: "Minimal analog wristwatch with a stylish dial and comfortable strap.",
    price: 1899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
    stock: 14,
    brand: "Fossil",
    ratings: 4.5,
  },
  {
    name: "UV Protection Sunglasses",
    description: "Stylish sunglasses designed for everyday outdoor use.",
    price: 999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    stock: 35,
    brand: "Ray-Ban",
    ratings: 4.4,
  },
  {
    name: "Leather Wallet",
    description: "Compact wallet with multiple card slots and a classic design.",
    price: 699,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    stock: 30,
    brand: "Wildhorn",
    ratings: 4.2,
  },
  {
    name: "Travel Backpack",
    description: "Spacious backpack suitable for college, work and short trips.",
    price: 1499,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    stock: 20,
    brand: "Skybags",
    ratings: 4.3,
  },
  {
    name: "Minimal Pendant Necklace",
    description: "Elegant minimal pendant necklace for everyday styling.",
    price: 899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
    stock: 25,
    brand: "Accessorize",
    ratings: 4.1,
  },

  // Home & Lifestyle
  {
    name: "Ceramic Coffee Mug",
    description: "Minimal ceramic coffee mug perfect for tea and coffee.",
    price: 349,
    category: "Home & Lifestyle",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
    stock: 45,
    brand: "Home Centre",
    ratings: 4.4,
  },
  {
    name: "Table Lamp",
    description: "Modern decorative table lamp for bedrooms and study spaces.",
    price: 1199,
    category: "Home & Lifestyle",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    stock: 12,
    brand: "IKEA",
    ratings: 4.3,
  },
  {
    name: "Indoor Plant Pot",
    description: "Decorative planter pot for indoor plants and home decoration.",
    price: 499,
    category: "Home & Lifestyle",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    stock: 30,
    brand: "Home Decor",
    ratings: 4.2,
  },
  {
    name: "Decorative Cushion",
    description: "Soft decorative cushion to add comfort and style to your living space.",
    price: 599,
    category: "Home & Lifestyle",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    stock: 24,
    brand: "Home Centre",
    ratings: 4.1,
  },
  {
    name: "Desk Organizer",
    description: "Practical desk organizer for keeping stationery and work essentials tidy.",
    price: 449,
    category: "Home & Lifestyle",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600",
    stock: 32,
    brand: "DeskMate",
    ratings: 4.3,
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Insert only products that do not already exist by name.
    for (const product of products) {
      await Product.updateOne(
        { name: product.name },
        { $setOnInsert: product },
        { upsert: true }
      );
    }

    console.log("Products seeded successfully!");
    console.log(`Products processed: ${products.length}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
};

seedProducts();
