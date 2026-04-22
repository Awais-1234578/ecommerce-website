export const shopSections = [
  {
    id: "clothings",
    title: "Cloths",
    description: "Everyday style, seasonal layers, and clean essentials.",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80",
    accent: "#7a4a2b",
  },
  {
    id: "shoes",
    title: "Shoes",
    description: "Sneakers and street-ready pairs for daily wear.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    accent: "#1f4f8b",
  },
];

export const latestProducts = [
  {
    id: 101,
    title: "Weekend Denim Set",
    category: "Clothing",
    price: "$59",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80",
    description: "A relaxed outfit built for casual days and travel.",
  },
  {
    id: 102,
    title: "Urban Runner Sneakers",
    category: "Shoes",
    price: "$79",
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1000&q=80",
    description: "Lightweight comfort with a modern everyday profile.",
  },
  {
    id: 103,
    title: "Smart Shirt Drop",
    category: "Clothing",
    price: "$39",
    image:
      "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=1000&q=80",
    description: "A sharp shirt that works for office or going out.",
  },
  {
    id: 104,
    title: "Everyday White Sneakers",
    category: "Shoes",
    price: "$69",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80",
    description: "Clean, versatile sneakers made for all-day wear.",
  },
];

export const allProducts = [...latestProducts];

export function getProductById(id) {
  return allProducts.find((product) => String(product.id) === String(id));
}