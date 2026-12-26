import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPKR, FREE_SHIPPING_THRESHOLD } from "../data/storeData";

const Navbar = () => {
  const { cartCount, cartSubtotal, wishlist } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  const scrollToSection = (sectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Announcement Bar */}
      <div className="bg-slate-900 text-slate-100 text-[11px] sm:text-xs py-2 px-4 text-center font-medium">
        <span>Free nationwide shipping on orders over {formatPKR(FREE_SHIPPING_THRESHOLD)}</span>
        <span className="hidden sm:inline mx-2 text-slate-500">•</span>
        <span className="hidden sm:inline">Use code <strong className="text-emerald-400">PAK10</strong> for 10% off your order</span>
      </div>

      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-extrabold shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
                B
              </div>
              <div className="leading-tight">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  Bazaar<span className="text-brand-600">PK</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <NavLink to="/" end className={navLinkClass}>Home</NavLink>
              <button
                type="button"
                onClick={() => scrollToSection('catalog')}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Shop
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('categories')}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Categories
              </button>
              <NavLink to="/cart" className={navLinkClass}>Cart & Checkout</NavLink>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5">
              <div
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold"
                title="Saved Wishlist Items"
              >
                <svg className="w-4 h-4 text-rose-500" fill={wishlist.length > 0 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{wishlist.length}</span>
              </div>

              <Link
                to="/cart"
                className="inline-flex items-center gap-2.5 bg-slate-900 hover:bg-brand-600 text-white px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm"
              >
                <div className="relative">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2.5 bg-brand-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-slate-900">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline">{formatPKR(cartSubtotal)}</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                aria-label="Toggle Menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Nav Drawer */}
          {mobileOpen && (
            <nav className="md:hidden pb-4 pt-2 border-t border-slate-100 flex flex-col gap-1 animate-fade-in">
              <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>Home</NavLink>
              <button
                type="button"
                onClick={() => scrollToSection('catalog')}
                className="text-left px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Shop All
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('categories')}
                className="text-left px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Categories
              </button>
              <NavLink to="/cart" onClick={() => setMobileOpen(false)} className={navLinkClass}>
                Cart & Checkout ({cartCount})
              </NavLink>
            </nav>
          )}
        </div>
      </header>
    </div>
  );
};

export default Navbar;
