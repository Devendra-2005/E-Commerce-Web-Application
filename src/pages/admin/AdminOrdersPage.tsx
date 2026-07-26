import React, { useEffect, useState } from 'react';
import { orderAPI } from '../../services/api';
import { Order, OrderStatus } from '../../types';
import { ShoppingBag, Truck, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await orderAPI.getAllOrders();
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    try {
      await orderAPI.updateStatus(orderId, status);
      showToast(`Order status updated to ${status}`, 'success');
      fetchOrders();
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Failed to update order status', 'error');
    }
  };

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Admin Order Processing
        </h1>
        <p className="text-xs text-slate-500 mt-1">Review orders and update fulfillment statuses</p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
              <th className="pb-3">Order ID</th>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Shipping City</th>
              <th className="pb-3">Total Amount</th>
              <th className="pb-3">Update Order Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {orders.map((ord) => (
              <tr key={ord._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="py-3 font-mono font-bold text-slate-600 dark:text-slate-300">#{ord._id}</td>
                <td className="py-3 font-bold text-slate-900 dark:text-white">{ord.userName}</td>
                <td className="py-3 text-slate-500">{ord.shippingAddress?.city}, {ord.shippingAddress?.country}</td>
                <td className="py-3 font-extrabold text-slate-900 dark:text-white">${ord.totalAmount.toFixed(2)}</td>
                <td className="py-3">
                  <select
                    value={ord.orderStatus}
                    onChange={(e) => handleStatusChange(ord._id, e.target.value as OrderStatus)}
                    className="px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
