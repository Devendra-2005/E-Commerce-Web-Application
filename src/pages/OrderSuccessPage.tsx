import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, Truck } from 'lucide-react';

export const OrderSuccessPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="max-w-xl mx-auto py-12 px-4 text-center space-y-6">
      <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-xl shadow-emerald-500/20">
        <CheckCircle2 className="w-12 h-12" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Order Placed Successfully!
        </h1>
        <p className="text-xs text-slate-500">
          Thank you for shopping with Thrinex Store. Your order ID is{' '}
          <strong className="text-slate-800 dark:text-slate-200 font-mono">#{id}</strong>
        </p>
      </div>

      {/* Track timeline status box */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-left space-y-4">
        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <Truck className="w-4 h-4 text-brand-500" /> Order Tracking Timeline
        </h3>

        <div className="space-y-3 pl-2 text-xs">
          <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400 font-bold">
            <span className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100 dark:ring-emerald-950" />
            <span>Order Confirmed & Payment Verified</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span>Packing in Warehouse</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span>Out for Express Delivery</span>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <Link
          to="/orders"
          className="px-6 py-3 rounded-2xl bg-brand-600 text-white font-bold text-xs shadow-lg shadow-brand-500/25 flex items-center gap-2"
        >
          View My Orders <Package className="w-4 h-4" />
        </Link>
        <Link
          to="/products"
          className="px-6 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};
