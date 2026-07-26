const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [
  // Mobiles / Phones
  {
    title: "Apple iPhone 15 Pro",
    description: "Apple iPhone 15 Pro 128GB, Natural Titanium - Super Retina XDR display, A17 Pro chip.",
    category: "Phones",
    brand: "Apple",
    price: 129900,
    stock: 12,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569"
  },
  {
    title: "Samsung Galaxy S24 Ultra",
    description: "Samsung Galaxy S24 Ultra 256GB - Titanium Gray, Galaxy AI, 200MP Camera.",
    category: "Phones",
    brand: "Samsung",
    price: 134999,
    stock: 15,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
  },
  {
    title: "OnePlus 12R",
    description: "OnePlus 12R 5G 256GB - Cool Blue. Snapdragon 8 Gen 2, 100W SUPERVOOC charging.",
    category: "Phones",
    brand: "OnePlus",
    price: 45999,
    stock: 25,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97"
  },

  // Devices / Laptops
  {
    title: "MacBook Air M3",
    description: "Apple MacBook Air M3 Laptop 13.6-inch, 8GB RAM, 256GB SSD storage.",
    category: "Devices",
    brand: "Apple",
    price: 114900,
    stock: 8,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8"
  },
  {
    title: "Dell XPS 15",
    description: "Dell XPS 15 9530 Laptop - Intel Core i7, 16GB RAM, 512GB SSD, NVIDIA RTX 4050.",
    category: "Devices",
    brand: "Dell",
    price: 149999,
    stock: 7,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
  },
  {
    title: "ASUS ROG Zephyrus G14",
    description: "ASUS ROG Zephyrus G14 Gaming Laptop - 14-inch OLED display, Ryzen 9, RTX 4060.",
    category: "Devices",
    brand: "ASUS",
    price: 139999,
    stock: 10,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302"
  },

  // Electronics
  {
    title: "Sony WH-1000XM5",
    description: "Sony WH-1000XM5 Noise Cancelling Wireless Headphones - Black.",
    category: "Electronics",
    brand: "Sony",
    price: 29999,
    stock: 18,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  },
  {
    title: "JBL Bar 5.1 Soundbar",
    description: "JBL Bar 5.1 Channel Home Theatre System with Wireless Subwoofer.",
    category: "Electronics",
    brand: "JBL",
    price: 54999,
    stock: 10,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d"
  },
  {
    title: "Apple Watch Series 9",
    description: "Apple Watch Series 9 GPS + Cellular, 45mm Midnight Aluminum.",
    category: "Electronics",
    brand: "Apple",
    price: 41900,
    stock: 20,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12"
  },

  // Clothes
  {
    title: "Nike Everyday Cotton Polo",
    description: "Nike Men's Classic Sport T-Shirt, Breathable Cotton Polo.",
    category: "Clothes",
    brand: "Nike",
    price: 2499,
    stock: 50,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518"
  },
  {
    title: "Levi's Classic Denim Jacket",
    description: "Levi's Men's Trucker Denim Jacket - Standard Fit, Blue Indigo.",
    category: "Clothes",
    brand: "Levi's",
    price: 4999,
    stock: 30,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0"
  },
  {
    title: "Adidas Originals Hoodie",
    description: "Adidas Originals Men's Trefoil Warm-up Hoodie - Cotton/Polyester cozy feel.",
    category: "Clothes",
    brand: "Adidas",
    price: 3999,
    stock: 35,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/amazon_clone";
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB successfully!");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products.");

    // Insert new products
    await Product.insertMany(products);
    console.log("Database seeded successfully with dummy products!");

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();
