const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

const { getAllProducts, getHomeProducts, getProductById, createProduct, updateProduct, deleteProduct } = require("../controllers/productcontroller");
const { registerUser, loginUser, logoutUser } = require("../controllers/authcontroller");
const { createOrder, getAllOrders } = require("../controllers/ordercontroller");
const authMiddleware = require("../Middleware/auth");
const adminMiddleware = require("../Middleware/admin");

// --- AUTH ROUTES ---

router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);
router.post("/auth/logout", logoutUser); // No middleware here, perfect.
// Public Products
router.get("/products", getAllProducts);
router.get("/products/home", getHomeProducts);
router.get("/products/:id", getProductById);

// Admin Products (With Multer)
router.post("/products", authMiddleware, adminMiddleware, upload.single("image"), createProduct);
router.put("/products/:id", authMiddleware, adminMiddleware, upload.single("image"), updateProduct);
router.delete("/products/:id", authMiddleware, adminMiddleware, deleteProduct);

// --- ORDER ROUTES ---
router.post("/orders", createOrder);
router.get("/orders", authMiddleware, adminMiddleware, getAllOrders);

module.exports = router;