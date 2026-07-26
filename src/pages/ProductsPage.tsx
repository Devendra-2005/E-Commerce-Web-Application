import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI, categoryAPI } from '../services/api';
import { Product, Category, FilterState } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { FilterPanel } from '../components/product/FilterPanel';
import { ProductSkeleton } from '../components/common/SkeletonLoader';
import { Search, ArrowUpDown, SlidersHorizontal, PackageX } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useWishlist();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const initialFilters: FilterState = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    brand: '',
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
    inStock: false,
    sort: 'newest',
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const isWishlistMode = searchParams.get('wishlist') === 'true';

  useEffect(() => {
    // Keep filter state aligned with searchParams
    const searchVal = searchParams.get('search') || '';
    const catVal = searchParams.get('category') || '';
    setFilters((prev) => ({ ...prev, search: searchVal, category: catVal }));
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        if (isWishlistMode) {
          setProducts(wishlist);
          setLoading(false);
          return;
        }

        const [prodRes, catRes] = await Promise.all([
          productAPI.getProducts(filters),
          categoryAPI.getCategories(),
        ]);
        setProducts(prodRes.data);
        setCategories(catRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filters, isWishlistMode, wishlist]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: '',
      brand: '',
      minPrice: 0,
      maxPrice: 1000,
      minRating: 0,
      inStock: false,
      sort: 'newest',
    });
    setSearchParams({});
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isWishlistMode ? 'My Favorite Wishlist' : 'Product Catalogue'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isWishlistMode
              ? 'Showing items you saved for later'
              : `Showing ${products.length} products matching your criteria`}
          </p>
        </div>

        {/* Sort & Mobile Filter Buttons */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="lg:hidden flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>

          <div className="flex items-center gap-2 flex-1 sm:flex-none">
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <select
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
              className="w-full sm:w-auto px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none cursor-pointer"
            >
              <option value="newest">Sort by: Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name-asc">Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar Filters Desktop */}
        <div className={`hidden lg:block lg:col-span-1`}>
          <FilterPanel
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
            categories={categories}
          />
        </div>

        {/* Sidebar Filters Mobile Modal */}
        {showMobileFilter && (
          <div className="lg:hidden col-span-1">
            <FilterPanel
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              categories={categories}
            />
          </div>
        )}

        {/* Product Grid Area */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                <PackageX className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 dark:text-slate-200">
                No Products Found
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                We couldn't find any products matching your active filter options or search term.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-xs shadow-md shadow-brand-500/25"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
