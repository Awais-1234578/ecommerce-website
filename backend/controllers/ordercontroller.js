const Order = require("../Models/Order");

const createOrder = async (req, res) => {
  try {
    const { items, total } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "No items in order." });
    }
    const order = await Order.create({ items, total });
    return res.status(201).json({ message: "Order placed successfully!", order });
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('items.product');
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({ message: "Server error.", error: error.message });
  }
};

module.exports = { createOrder, getAllOrders };
