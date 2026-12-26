import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard, { SkeletonCard } from "../components/ProductCard";
import { formatPKR, formatCategory, FREE_SHIPPING_THRESHOLD } from "../data/storeData";

const HomePage = () => {
  const {
    products,
    loading,
    error,
    usingFallback,
    fetchProducts,
    loadFallbackCatalog,
    addToCart,
    showToast
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['all', ...unique];
  }, [products]);

  const featuredPreview = useMemo(() => products.slice(0, 3), [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const matchesPrice =
        maxPrice === 'all' || product.pricePKR <= Number(maxPrice);

      return matchesSearch && matchesCategory && matchesPrice;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.pricePKR - b.pricePKR);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.pricePKR - a.pricePKR);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }
    return sorted;
  }, [products, searchQuery, selectedCategory, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMaxPrice('all');
    setSortBy('featured');
  };

  const handleSelectCategoryAndScroll = (cat) => {
    setSelectedCategory(cat);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewBestSellers = () => {
    setSortBy('rating');
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyVoucher = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Voucher code ${code} copied!`);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    setNewsletterEmail('');
    showToast('Thanks for subscribing to BazaarPK updates!');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'all' ||
    maxPrice !== 'all' ||
    sortBy !== 'featured';

  const trustItems = [
    {
      title: 'Free Delivery',
      desc: `On orders over ${formatPKR(FREE_SHIPPING_THRESHOLD)}`,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zM3 5h11v9H3V5zm11 4h4l3 3v2h-7V9z" />
      )
    },
    {
      title: 'Cash on Delivery',
      desc: 'Pay safely at your doorstep',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      )
    },
    {
      title: '7-Day Easy Returns',
      desc: 'Hassle-free exchange policy',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      )
    },
    {
      title: 'Verified Quality',
      desc: 'Curated & quality-checked items',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      )
    }
  ];

  const categoryShowcase = [
    {
      id: 'all',
      label: 'All Products',
      subtitle: 'Full store catalog',
      bg: 'from-slate-800 to-slate-900',
      icon: <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    },
    {
      id: 'electronics',
      label: 'Electronics',
      subtitle: 'Tech & accessories',
      bg: 'from-emerald-600 to-teal-800',
      icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    },
    {
      id: "men's clothing",
      label: "Men's Fashion",
      subtitle: 'Apparel & everyday wear',
      bg: 'from-sky-700 to-slate-900',
      icon: <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    },
    {
      id: "women's clothing",
      label: "Women's Fashion",
      subtitle: 'Seasonal styles',
      bg: 'from-rose-600 to-pink-900',
      icon: <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    },
    {
      id: 'jewelery',
      label: 'Jewelry',
      subtitle: 'Timeless pieces',
      bg: 'from-amber-600 to-orange-800',
      icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l3.09 6.26L22 10.27l-5 4.87 1.18 6.88L12 18.77l-6.18 3.25L7 15.14 2 10.27l6.91-1.01L12 3z" />
    }
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900 text-white p-6 sm:p-10 lg:p-12 mb-8 shadow-xl shadow-slate-900/10">
        <div className="absolute -right-16 -top-16 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-20 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-300 mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              New Arrivals
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-4">
              Shop Smarter Across Pakistan
            </h1>
            <p className="text-slate-300 text-sm sm:text-base mb-7 leading-relaxed max-w-xl">
              Discover curated electronics, fashion, and timeless accessories delivered straight to your door. Enjoy Cash on Delivery and free nationwide shipping on orders over {formatPKR(FREE_SHIPPING_THRESHOLD)}.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors shadow-lg shadow-brand-500/25 inline-flex items-center gap-2"
              >
                Browse Catalog
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <button
                type="button"
                onClick={handleViewBestSellers}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Best Sellers
              </button>
            </div>
          </div>

          {/* Hero Highlight Cards */}
          {featuredPreview.length > 0 && (
            <div className="hidden lg:grid lg:col-span-5 grid-cols-2 gap-3.5">
              {featuredPreview.slice(0, 2).map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="bg-white/10 hover:bg-white/15 backdrop-blur border border-white/15 rounded-2xl p-3.5 transition-all group"
                >
                  <div className="bg-white rounded-xl h-32 p-3 flex items-center justify-center mb-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-24 object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="text-xs font-semibold text-white line-clamp-2 mb-1">{item.title}</p>
                  <p className="text-sm font-extrabold text-emerald-300">{formatPKR(item.pricePKR)}</p>
                </Link>
              ))}
              {featuredPreview[2] && (
                <Link
                  to={`/product/${featuredPreview[2].id}`}
                  className="col-span-2 bg-white/10 hover:bg-white/15 backdrop-blur border border-white/15 rounded-2xl p-3.5 flex items-center gap-4 transition-all group"
                >
                  <div className="bg-white rounded-xl w-20 h-20 p-2 flex items-center justify-center shrink-0">
                    <img
                      src={featuredPreview[2].image}
                      alt={featuredPreview[2].title}
                      className="max-h-14 object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-300">Trending Pick</span>
                    <p className="text-sm font-semibold text-white truncate">{featuredPreview[2].title}</p>
                    <p className="text-sm font-extrabold text-emerald-300 mt-0.5">{formatPKR(featuredPreview[2].pricePKR)}</p>
                  </div>
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Trust & Service Highlights */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
        {trustItems.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-start gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {item.icon}
              </svg>
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900">{item.title}</h2>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Shop by Category */}
      <section id="categories" className="mb-10 scroll-mt-28">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Shop by Category</h2>
            <p className="text-xs sm:text-sm text-slate-500">Find what you need in seconds.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {categoryShowcase.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectCategoryAndScroll(cat.id)}
              className={`text-left rounded-2xl p-4 bg-gradient-to-br ${cat.bg} text-white transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-md ${
                selectedCategory === cat.id ? 'ring-2 ring-brand-500 ring-offset-2' : ''
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center mb-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                  {cat.icon}
                </svg>
              </div>
              <p className="font-bold text-sm">{cat.label}</p>
              <p className="text-[11px] text-white/75 mt-0.5">{cat.subtitle}</p>
            </button>
          ))}
        </div>
      </section>

      {usingFallback && (
        <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl text-sm flex flex-wrap items-center justify-between gap-2">
          <span>Showing our featured offline collection while we reconnect to the full catalog.</span>
          <button
            type="button"
            onClick={fetchProducts}
            className="font-semibold underline hover:text-amber-950"
          >
            Refresh Catalog
          </button>
        </div>
      )}

      {/* Search & Filter Control Panel */}
      <section id="catalog" className="scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Featured Collection</h2>
            <p className="text-xs sm:text-sm text-slate-500">All prices shown in Pakistani Rupees (PKR).</p>
          </div>
          {!loading && !error && (
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full self-start sm:self-auto">
              Showing {filteredProducts.length} of {products.length} products
            </span>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            <div className="md:col-span-5 relative">
              <svg className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, categories..."
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                aria-label="Filter by maximum price"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
              >
                <option value="all">All Prices (PKR)</option>
                <option value="5000">Under Rs. 5,000</option>
                <option value="15000">Under Rs. 15,000</option>
                <option value="35000">Under Rs. 35,000</option>
                <option value="100000">Under Rs. 100,000</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className="w-full md:w-auto px-3.5 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                title="Reset all filters"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat === 'all' ? 'All Categories' : formatCategory(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid States */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : error ? (
          <div className="bg-white border border-red-200 rounded-2xl p-8 text-center max-w-lg mx-auto shadow-sm">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Could Not Load Catalog</h3>
            <p className="text-sm text-slate-500 mb-5">{error}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={fetchProducts}
                className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={loadFallbackCatalog}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-xl transition"
              >
                Browse Featured Collection
              </button>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-md mx-auto">
            <p className="text-lg font-bold text-slate-800 mb-1">No matching products found</p>
            <p className="text-sm text-slate-500 mb-5">Try adjusting your search keywords or PKR price filter.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-slate-900 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* Mid-Page Voucher Banner */}
      <section className="mt-14 rounded-3xl bg-gradient-to-r from-brand-700 to-slate-900 text-white p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
        <div>
          <span className="inline-block bg-white/15 text-emerald-200 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
            Limited Time Offer
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-1.5">Get 15% Off Your Next Order</h2>
          <p className="text-emerald-100/90 text-sm">
            Apply promo code <strong className="text-white">BAZAAR15</strong> at checkout on all electronics, fashion & jewelry.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleCopyVoucher('BAZAAR15')}
            className="bg-white text-slate-900 hover:bg-emerald-50 font-bold px-5 py-3 rounded-xl text-sm transition shadow-sm"
          >
            Copy Code: BAZAAR15
          </button>
          <Link
            to="/cart"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm transition"
          >
            Go to Cart
          </Link>
        </div>
      </section>

      {/* Newsletter Strip */}
      <section className="mt-10 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 mb-1">Stay in the Loop</h2>
          <p className="text-sm text-slate-500">Subscribe for fresh arrivals, seasonal sales, and exclusive discount codes.</p>
        </div>
        <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row w-full lg:w-auto gap-2.5">
          <input
            type="email"
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 sm:w-72 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
          />
          <button
            type="submit"
            className="bg-slate-900 hover:bg-brand-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
          >
            Subscribe
          </button>
        </form>
      </section>
    </main>
  );
};

export default HomePage;
