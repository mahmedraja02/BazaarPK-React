import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPKR, formatCategory, PAKISTAN_CITIES, PROMO_CODES, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from "../data/storeData";

const CartPage = () => {
  const {
    cart,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    showToast
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: 'Lahore',
    address: '',
    paymentMethod: 'cod'
  });
  const [formError, setFormError] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  const shippingFee = cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD
    ? 0
    : STANDARD_SHIPPING_FEE;

  const discountAmount = appliedPromo
    ? Math.round((cartSubtotal * appliedPromo.discountPercent) / 100)
    : 0;

  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] });
      setPromoError('');
      showToast(`Promo code ${code} applied!`);
    } else {
      setPromoError('Invalid code. Try PAK10 or BAZAAR15.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setFormError('Please complete your name, phone number, and delivery address.');
      return;
    }
    setFormError('');
    const orderId = 'BPK-' + Math.floor(100000 + Math.random() * 900000);
    setCompletedOrder({
      orderId,
      customer: { ...formData },
      items: [...cart],
      total: grandTotal,
      date: new Date().toLocaleDateString('en-PK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    });
    clearCart();
    setAppliedPromo(null);
    showToast(`Order ${orderId} confirmed!`);
  };

  if (completedOrder) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-12 animate-fade-in">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm text-center">
          <div className="w-16 h-16 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mx-auto mb-4">
            <svg className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Order Placed Successfully!</h1>
          <p className="text-sm text-slate-500 mb-6">
            Thank you, <strong className="text-slate-800">{completedOrder.customer.fullName}</strong>. Your order is being prepared for delivery to {completedOrder.customer.city}.
          </p>

          <div className="bg-slate-50 rounded-2xl p-5 text-left text-sm space-y-2 border border-slate-100 mb-6">
            <div className="flex justify-between">
              <span className="text-slate-500">Order Reference</span>
              <span className="font-bold text-slate-900">{completedOrder.orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Date</span>
              <span className="font-medium text-slate-800">{completedOrder.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Payment Method</span>
              <span className="font-medium text-slate-800 uppercase">{completedOrder.customer.paymentMethod}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200">
              <span className="font-bold text-slate-900">Total Paid / Payable</span>
              <span className="font-extrabold text-brand-700 text-base">{formatPKR(completedOrder.total)}</span>
            </div>
          </div>

          <Link
            to="/"
            className="inline-block bg-slate-900 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl text-sm transition"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="bg-white rounded-3xl border border-slate-200 p-10 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Your Shopping Cart is Empty</h1>
          <p className="text-sm text-slate-500 mb-6">
            Browse our catalog and add items to your cart to proceed with checkout.
          </p>
          <Link
            to="/"
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Shopping Cart</h1>
          <p className="text-sm text-slate-500">Manage your items and complete your order in PKR.</p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline"
        >
          Clear Entire Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items List */}
        <section className="lg:col-span-7 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm"
            >
              <Link
                to={`/product/${item.id}`}
                className="w-20 h-20 rounded-xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center shrink-0"
              >
                <img src={item.image} alt={item.title} className="max-h-16 max-w-full object-contain" />
              </Link>

              <div className="flex-1 min-w-0">
                <Link
                  to={`/product/${item.id}`}
                  className="font-bold text-slate-900 hover:text-brand-600 text-sm sm:text-base line-clamp-2"
                >
                  {item.title}
                </Link>
                <p className="text-xs text-slate-400 mt-0.5 capitalize">{formatCategory(item.category)}</p>
                <p className="text-sm font-bold text-brand-700 mt-1.5">{formatPKR(item.pricePKR)} each</p>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto sm:flex-col sm:items-end gap-3">
                <div className="inline-flex items-center border border-slate-200 rounded-xl">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-l-xl font-bold"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="px-3 py-1.5 text-sm font-bold text-slate-900">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-r-xl font-bold"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {formatPKR(item.pricePKR * item.quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-red-600 transition"
                    title="Remove item"
                    aria-label="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Summary & Checkout Form */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900 mb-4">Order Summary</h2>

            <form onSubmit={handleApplyPromo} className="flex gap-2 mb-4">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (PAK10)"
                className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="bg-slate-900 hover:bg-brand-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
              >
                Apply
              </button>
            </form>
            {promoError && <p className="text-xs text-red-600 mb-3">{promoError}</p>}
            {appliedPromo && (
              <div className="flex items-center justify-between bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-2 rounded-lg mb-3">
                <span>Applied: {appliedPromo.label}</span>
                <button
                  type="button"
                  onClick={() => setAppliedPromo(null)}
                  className="underline"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="space-y-2.5 text-sm border-t border-slate-100 pt-4">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{formatPKR(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-brand-600">
                  <span>Discount</span>
                  <span className="font-semibold">− {formatPKR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-semibold text-slate-900">
                  {shippingFee === 0 ? 'FREE' : formatPKR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-3 border-t border-slate-100">
                <span>Grand Total</span>
                <span className="text-brand-700">{formatPKR(grandTotal)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleCheckoutSubmit} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">Delivery Details</h2>

            {formError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-3.5 py-2.5 rounded-xl">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="e.g., Ayesha Khan"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="0300-1234567"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  {PAKISTAN_CITIES.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Street Address *</label>
              <textarea
                name="address"
                rows="2"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="House #, Street, Sector / Block"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Payment Method</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'cod', label: 'Cash on Delivery' },
                  { id: 'jazzcash', label: 'JazzCash' },
                  { id: 'card', label: 'Debit Card' }
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, paymentMethod: method.id }))}
                    className={`px-2 py-2 rounded-xl text-xs font-semibold border transition ${
                      formData.paymentMethod === method.id
                        ? 'bg-brand-50 border-brand-500 text-brand-700'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {method.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-xl text-sm transition shadow-md shadow-brand-600/20"
            >
              Place Order — {formatPKR(grandTotal)}
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
};

export default CartPage;
