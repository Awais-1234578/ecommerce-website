

const mongoose = require("mongoose");
const Product = require("../Models/Product");

const seedProducts = [
  {
    title: "Weekend Denim Set",
    category: "Clothing",
    price: "$59",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80",
    description: "A relaxed outfit built for casual days and travel.",
  },
  {
    title: "Urban Runner Sneakers",
    category: "Shoes",
    price: "$79",
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1000&q=80",
    description: "Lightweight comfort with a modern everyday profile.",
  },
  {
    title: "Smart Shirt Drop",
    category: "Clothing",
    price: "$39",
    image:
      "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=1000&q=80",
    description: "A sharp shirt that works for office or going out.",
  },
  {
    title: "Everyday White Sneakers",
    category: "Shoes",
    price: "$69",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80",
    description: "Clean, versatile sneakers made for all-day wear.",
  },
];

async function importProducts() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/eshop");
    await Product.deleteMany(); // Optional: clear existing products
    await Product.insertMany(seedProducts);
    console.log("Products imported!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

importProducts();
