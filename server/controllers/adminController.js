const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

// Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    const orders = await Order.find();

    const totalRevenue = orders.reduce(
      (sum, order) => sum + (order.total || 0),
      0
    );

    const latestOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const latestProducts = await Product.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
      latestOrders,
      latestProducts,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
