import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Headphones, Send, CreditCard } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Proposition Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-3 rounded-xl bg-brand-500/10 text-brand-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Free Express Shipping</h4>
              <p className="text-xs text-slate-400">On all orders over $150</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Secure Encrypted Payments</h4>
              <p className="text-xs text-slate-400">256-bit SSL Protection</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">30-Day Money Back</h4>
              <p className="text-xs text-slate-400">Hassle-free return policy</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">24/7 Priority Support</h4>
              <p className="text-xs text-slate-400">Dedicated expert assistance</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                T
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                THRINEX<span className="text-brand-400">STORE</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Discover cutting-edge gadgets, smart wearables, studio audio, and lifestyle accessories engineered for peak performance and aesthetics.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 max-w-sm pt-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-brand-500"
              />
              <button type="submit" className="p-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-medium text-xs flex items-center gap-1 transition-all">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-4">Shop Categories</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/products?category=Electronics" className="hover:text-white transition-colors">Electronics & PCs</Link></li>
              <li><Link to="/products?category=Wearables" className="hover:text-white transition-colors">Smart Wearables</Link></li>
              <li><Link to="/products?category=Audio" className="hover:text-white transition-colors">Audio & Headphones</Link></li>
              <li><Link to="/products?category=Apparel" className="hover:text-white transition-colors">Apparel & Merch</Link></li>
              <li><Link to="/products?category=Accessories" className="hover:text-white transition-colors">Tech Accessories</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-4">Account & Orders</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/orders" className="hover:text-white transition-colors">Track Order History</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">User Profile Settings</Link></li>
              <li><Link to="/admin" className="hover:text-amber-400 transition-colors font-medium">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Demo Info */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-4">Demo Credentials</h4>
            <div className="space-y-2 text-xs text-slate-400 bg-slate-800/60 p-3 rounded-xl border border-slate-700">
              <p><strong className="text-white">Admin:</strong> admin@store.com</p>
              <p><strong className="text-white">User:</strong> user@store.com</p>
              <p><strong className="text-white">Password:</strong> password123</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Thrinex Store Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><CreditCard className="w-4 h-4 text-slate-400" /> Visa / MasterCard / ApplePay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
