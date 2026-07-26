import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Zap,
  Star,
  ShieldCheck,
  TrendingUp,
  Award,
  Layers,
} from 'lucide-react';
import { productAPI, categoryAPI } from '../services/api';
import { Product, Category } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { ProductSkeleton } from '../components/common/SkeletonLoader';

export const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [prodRes, catRes] = await Promise.all([
          productAPI.getProducts({ sort: 'rating' }),
          categoryAPI.getCategories(),
        ]);
        setFeaturedProducts(prodRes.data.slice(0, 8));
        setCategories(catRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden pt-8 pb-12 md:py-20 rounded-3xl bg-gradient-to-br from-slate-900 via-brand-950 to-indigo-950 text-white border border-slate-800 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen Innovation Store
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Elevate Your Tech & Lifestyle with{' '}
              <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Thrinex
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg">
              Explore hyper-refined wireless acoustics, bio-metric wearables, high-density storage, and modern aesthetic gear engineered for perfection.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/products"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-600 hover:from-brand-600 hover:to-indigo-700 text-white font-bold text-sm shadow-xl shadow-brand-500/30 flex items-center gap-2 transition-all hover:scale-105"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products?category=Electronics"
                className="px-6 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-700 transition-all"
              >
                Explore Electronics
              </Link>
            </div>

            {/* Social Trust Metrics */}
            <div className="pt-6 border-t border-slate-800 flex items-center gap-8 text-xs text-slate-400">
              <div>
                <span className="font-extrabold text-lg text-white block">10,000+</span>
                Happy Customers
              </div>
              <div className="h-8 w-px bg-slate-800" />
              <div>
                <span className="font-extrabold text-lg text-white block">4.9 / 5.0</span>
                Customer Rating
              </div>
            </div>
          </motion.div>

          {/* Hero Featured Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-md p-4 rounded-3xl bg-slate-800/50 backdrop-blur-xl border border-slate-700/60 shadow-2xl">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
                  alt="Aura Sound ANC"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-brand-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-current" /> Hot Deal of the Week
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-white text-base">Aura Sound Pro ANC</h3>
                  <p className="text-xs text-slate-400">Wireless Noise Canceling Headphones</p>
                </div>
                <div className="text-right">
                  <span className="text-xs line-through text-slate-500">$249.99</span>
                  <p className="font-extrabold text-lg text-emerald-400">$199.99</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Browse Categories
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Find products tailored to your needs
            </p>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <Link
              key={cat._id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 dark:hover:border-brand-500 shadow-sm hover:shadow-lg transition-all text-center space-y-3"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-brand-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-brand-600 to-indigo-700 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg z-10">
          <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold tracking-wider uppercase">
            Limited Time Offer
          </span>
          <h2 className="text-3xl font-extrabold">Save 20% On Your First Order!</h2>
          <p className="text-xs text-brand-100">
            Use code <strong className="underline font-bold text-white">PROMO10</strong> or <strong className="underline font-bold text-white">SUPER20</strong> at checkout to unlock instant discounts.
          </p>
        </div>
        <Link
          to="/products"
          className="z-10 px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-slate-100 shadow-lg transition-all whitespace-nowrap"
        >
          Claim Discount Now
        </Link>
      </section>

      {/* Featured Products Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-brand-500" /> Featured Products
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hand-picked trending items with top customer ratings
            </p>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
          >
            Explore Catalog <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
