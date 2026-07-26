import { store } from '../utils/inMemoryStore.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

export const getDashboardAnalytics = async (req, res) => {
  try {
    let totalProducts = 0;
    let totalOrders = 0;
    let totalCustomers = 0;
    let totalRevenue = 0;
    let recentOrders = [];
    let lowStockProducts = [];

    if (req.isMongoConnected) {
      totalProducts = await Product.countDocuments();
      totalOrders = await Order.countDocuments();
      totalCustomers = await User.countDocuments({ role: 'customer' });

      const paidOrders = await Order.find({ orderStatus: { $ne: 'Cancelled' } });
      totalRevenue = paidOrders.reduce((sum, order) => sum + order.totalAmount, 0);

      recentOrders = await Order.find({}).sort({ createdAt: -1 }).limit(5);
      lowStockProducts = await Product.find({ stock: { $lte: 10 } }).limit(5);
    } else {
      totalProducts = store.products.length;
      totalOrders = store.orders.length;
      totalCustomers = store.users.filter((u) => u.role === 'customer').length;
      totalRevenue = store.orders
        .filter((o) => o.orderStatus !== 'Cancelled')
        .reduce((sum, o) => sum + o.totalAmount, 0);
      recentOrders = store.orders.slice(0, 5);
      lowStockProducts = store.products.filter((p) => p.stock <= 10).slice(0, 5);
    }

    return res.json({
      totalProducts,
      totalOrders,
      totalCustomers,
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      recentOrders,
      lowStockProducts,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
