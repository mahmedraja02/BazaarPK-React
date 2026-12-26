import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard, { StarRating } from "../components/ProductCard";
import { formatPKR, formatCategory } from "../data/storeData";
const FREE_SHIPPING_THRESHOLD = 5000;
const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQuantity(1);
  }, [id]);

  const product = products.find((item) => String(item.id) === String(id));

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 animate-pulse grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-80 bg-slate-100 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-5 w-32 bg-slate-100 rounded-full" />
            <div className="h-8 w-3/4 bg-slate-200 rounded" />
            <div className="h-24 w-full bg-slate-100 rounded" />
            <div className="h-10 w-40 bg-slate-200 rounded" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Product Not Found</h1>
        <p className="text-slate-500 mb-6">The product you are looking for is unavailable or has been moved.</p>
        <Link to="/" className="bg-brand-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm">
          Back to Shop
        </Link>
      </main>
    );
  }

  const saved = isWishlisted(product.id);

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span>/</span>
        <span className="capitalize">{formatCategory(product.category)}</span>
        <span>/</span>
        <span className="text-slate-800 truncate max-w-xs">{product.title}</span>
      </nav>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Image Showcase */}
        <div className="bg-slate-50/70 rounded-2xl p-8 sm:p-12 flex items-center justify-center min-h-[320px] sm:min-h-[420px] border border-slate-100 relative">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-80 sm:max-h-96 object-contain"
          />
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center border transition ${
              saved
                ? 'bg-rose-50 border-rose-200 text-rose-500'
                : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500'
            }`}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <svg className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Product Details */}
        <div>
          <span className="inline-block bg-brand-50 text-brand-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
            {formatCategory(product.category)}
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-3">
            {product.title}
          </h1>

          <div className="mb-5">
            <StarRating rate={product.rating?.rate || 4.3} count={product.rating?.count || 0} />
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Price (PKR)</p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900">{formatPKR(product.pricePKR)}</span>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                In Stock
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5">
  {product.pricePKR >= FREE_SHIPPING_THRESHOLD
    ? 'Qualifies for FREE delivery across Pakistan!'
    : `Standard delivery charges apply (Free above ${formatPKR(FREE_SHIPPING_THRESHOLD)})`}
</p>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Quantity & Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="inline-flex items-center border border-slate-200 rounded-xl bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-l-xl font-bold"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="px-4 py-2.5 text-sm font-bold text-slate-900 min-w-[2.5rem] text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-r-xl font-bold"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, quantity)}
              className="flex-1 sm:flex-none bg-slate-900 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors shadow-sm"
            >
              Add to Cart — {formatPKR(product.pricePKR * quantity)}
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 sm:flex-none bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors shadow-sm"
            >
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-5 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              Cash on Delivery Available
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              7-Day Easy Return Policy
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-slate-900">Related Products</h2>
            <Link to="/" className="text-sm font-semibold text-brand-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} onAddToCart={addToCart} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetailsPage;
