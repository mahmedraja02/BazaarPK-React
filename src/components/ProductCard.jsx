import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPKR, formatCategory } from "../data/storeData";

export const StarRating = ({ rate = 0, count = 0 }) => {
  const fullStars = Math.round(rate);
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-amber-400" aria-label={`Rated ${rate} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-3.5 h-3.5 ${star <= fullStars ? 'fill-current' : 'text-slate-200 fill-current'}`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-xs font-medium text-slate-500">
        {rate.toFixed(1)} {count > 0 && `(${count})`}
      </span>
    </div>
  );
};

export const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-slate-200/80 p-4 animate-pulse flex flex-col">
    <div className="h-52 bg-slate-100 rounded-xl mb-4" />
    <div className="h-4 w-24 bg-slate-100 rounded-full mb-3" />
    <div className="h-4 w-full bg-slate-100 rounded mb-2" />
    <div className="h-4 w-2/3 bg-slate-100 rounded mb-4" />
    <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
      <div className="h-6 w-24 bg-slate-200 rounded" />
      <div className="h-9 w-24 bg-slate-200 rounded-xl" />
    </div>
  </div>
);

const ProductCard = ({ product, onAddToCart }) => {
  const { toggleWishlist, isWishlisted } = useStore();
  const { id, title, image, category, pricePKR, rating } = product;
  const saved = isWishlisted(id);

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/80 hover:border-brand-500/40 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 flex flex-col overflow-hidden animate-fade-in">
      <div className="relative bg-white p-6 h-56 flex items-center justify-center overflow-hidden">
        <Link to={`/product/${id}`} className="flex items-center justify-center w-full h-full">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="max-h-44 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        <span className="absolute top-3 left-3 bg-slate-100/95 backdrop-blur text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-full">
          {formatCategory(category)}
        </span>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
            saved
              ? 'bg-rose-50 border-rose-200 text-rose-500'
              : 'bg-white/90 border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200'
          }`}
        >
          <svg className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <div className="p-4 pt-3 flex flex-col flex-1 border-t border-slate-100">
        <div className="mb-1.5">
          <StarRating rate={rating?.rate || 4.2} count={rating?.count || 0} />
        </div>

        <Link
          to={`/product/${id}`}
          className="font-semibold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-2 text-sm sm:text-base mb-3"
          title={title}
        >
          {title}
        </Link>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Price</p>
            <p className="text-lg font-extrabold text-slate-900">{formatPKR(pricePKR)}</p>
          </div>
          <button
            type="button"
            onClick={() => onAddToCart(product, 1)}
            className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-brand-600 active:scale-95 text-white text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-xl transition-all shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
