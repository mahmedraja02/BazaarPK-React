import React from "react";
import { Link } from "react-router-dom";
import { formatPKR, FREE_SHIPPING_THRESHOLD } from "../data/storeData";

const Footer = () => (
  <footer className="bg-white border-t border-slate-200 mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-extrabold">B</div>
            <span className="font-extrabold text-lg text-slate-900">Bazaar<span className="text-brand-600">PK</span></span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed mb-4">
            Your trusted online destination across Pakistan for curated electronics, fashion, and accessories.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md">COD</span>
            <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md">JazzCash</span>
            <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-md">Cards</span>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 text-sm mb-3">Shop</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link to="/" className="hover:text-brand-600 transition-colors">All Products</Link></li>
            <li><a href="#catalog" className="hover:text-brand-600 transition-colors">Electronics & Tech</a></li>
            <li><a href="#catalog" className="hover:text-brand-600 transition-colors">Men's & Women's Fashion</a></li>
            <li><a href="#catalog" className="hover:text-brand-600 transition-colors">Jewelry & Accessories</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 text-sm mb-3">Customer Care</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link to="/cart" className="hover:text-brand-600 transition-colors">Shopping Cart & Checkout</Link></li>
            <li><span className="text-slate-500">Free Shipping Over {formatPKR(FREE_SHIPPING_THRESHOLD)}</span></li>
            <li><span className="text-slate-500">7-Day Easy Return Guarantee</span></li>
            <li><span className="text-slate-500">Support: help@bazaarpk.shop</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 text-sm mb-3">Exclusive Offers</h4>
          <p className="text-sm text-slate-500 mb-3 leading-relaxed">
            Save instantly at checkout with our active seasonal vouchers:
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2">
              <span className="font-bold text-slate-800">PAK10</span>
              <span className="text-brand-700 font-semibold">10% Off Order</span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2">
              <span className="font-bold text-slate-800">BAZAAR15</span>
              <span className="text-brand-700 font-semibold">15% Off Order</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} BazaarPK. All rights reserved.</p>
        <p>Nationwide Delivery • Cash on Delivery</p>
      </div>
    </div>
  </footer>
);

export default Footer;
