const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");

/**
 * @desc Admin dashboard stats
 * @route GET /api/admin/dashboard
 * @access Admin
 */
const getDashboardStats = async (req, res) => {
  try {
    // 1️⃣ Total users
    const totalUsers = await User.countDocuments();

    // 2️⃣ Total orders
    const totalOrders = await Order.countDocuments();

    // 3️⃣ Total revenue (only delivered orders)
    const orders = await Order.find({ isDelivered: true });
    const totalRevenue = orders.reduce(
      (acc, order) => acc + order.totalPrice,
      0
    );

    // 4️⃣ Recent orders
    const recentOrders = await Order.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name email");

    // 5️⃣ Low-stock products
    const lowStockProducts = await Product.find({
      countInStock: { $lte: 5 },
    });

    res.json({
      totalUsers,
      totalOrders,
      totalRevenue,
      recentOrders,
      lowStockProducts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats };
