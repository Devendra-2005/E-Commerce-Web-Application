import { store } from '../utils/inMemoryStore.js';
import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0 || !totalAmount || !shippingAddress || !paymentMethod) {
      return res.status(400).json({ message: 'Missing order details or empty cart items' });
    }

    if (req.isMongoConnected) {
      const order = await Order.create({
        user: req.user._id,
        userName: req.user.name,
        userEmail: req.user.email,
        items,
        totalAmount,
        shippingAddress,
        paymentMethod,
        orderStatus: 'Pending',
        isPaid: true,
        paidAt: new Date(),
      });
      return res.status(201).json(order);
    } else {
      const newOrder = {
        _id: 'ord_' + Math.floor(1000 + Math.random() * 9000),
        user: req.user._id,
        userName: req.user.name,
        userEmail: req.user.email,
        items,
        totalAmount: parseFloat(totalAmount),
        shippingAddress,
        paymentMethod,
        orderStatus: 'Pending',
        isPaid: true,
        paidAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      store.orders.unshift(newOrder);
      return res.status(201).json(newOrder);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    if (req.isMongoConnected) {
      const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
      return res.json(orders);
    } else {
      const userOrders = store.orders.filter((o) => o.user === req.user._id);
      return res.json(userOrders);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    if (req.isMongoConnected) {
      const orders = await Order.find({}).sort({ createdAt: -1 });
      return res.json(orders);
    } else {
      return res.json(store.orders);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus } = req.body;

    const validStatuses = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: 'Invalid order status value' });
    }

    if (req.isMongoConnected) {
      const order = await Order.findByIdAndUpdate(id, { orderStatus }, { new: true });
      if (!order) return res.status(404).json({ message: 'Order not found' });
      return res.json(order);
    } else {
      const orderIndex = store.orders.findIndex((o) => o._id === id);
      if (orderIndex === -1) return res.status(404).json({ message: 'Order not found' });
      store.orders[orderIndex].orderStatus = orderStatus;
      return res.json(store.orders[orderIndex]);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.isMongoConnected) {
      const order = await Order.findById(id);
      if (!order) return res.status(404).json({ message: 'Order not found' });
      if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to cancel this order' });
      }
      order.orderStatus = 'Cancelled';
      await order.save();
      return res.json(order);
    } else {
      const orderIndex = store.orders.findIndex((o) => o._id === id);
      if (orderIndex === -1) return res.status(404).json({ message: 'Order not found' });
      if (store.orders[orderIndex].user !== req.user._id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to cancel this order' });
      }
      store.orders[orderIndex].orderStatus = 'Cancelled';
      return res.json(store.orders[orderIndex]);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
