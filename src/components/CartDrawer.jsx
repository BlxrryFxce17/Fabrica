import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Trash2, ShoppingBag, ArrowRight, CheckCircle, Minus, Plus, Truck, Sparkles } from 'lucide-react';

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, updateCartQty, removeFromCart, placeOrder } = useApp();
  const [address, setAddress] = useState('501 Tech Park Road, Bengaluru, KA 560100');
  const [placing, setPlacing] = useState(false);
  const [success, setSuccess] = useState(null);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((s, i) => {
    const up = i.quantity >= i.product.moq * 2 ? i.product.bulkPrice : i.product.price;
    return s + up * i.quantity;
  }, 0);
  const totalUnits = cart.reduce((s, i) => s + i.quantity, 0);

  const checkout = async () => {
    if (!cart.length) return;
    setPlacing(true);
    const r = await placeOrder({ address });
    setPlacing(false);
    if (r.success) setSuccess(r.orders); // Now returns an array of orders
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => { setIsCartOpen(false); setSuccess(null); }}>
      <div 
        onClick={e => e.stopPropagation()} 
        className="w-full max-w-md h-full bg-white dark:bg-slate-950 flex flex-col shadow-2xl animate-[slideIn_0.35s_ease-out] border-l border-slate-200 dark:border-slate-800"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-md shadow-emerald-500/20">
              <ShoppingBag size={18} className="text-white" />
            </div>
            <div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">Shopping Cart</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{cart.length} item{cart.length !== 1 ? 's' : ''} • {totalUnits} units</div>
            </div>
          </div>
          <button 
            onClick={() => { setIsCartOpen(false); setSuccess(null); }} 
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {success ? (
          <div className="px-6 py-12 text-center m-auto animate-[fadeUp_0.5s_ease-out]">
            <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center mx-auto mb-5 animate-[bounceIn_0.6s_ease-out]">
              <CheckCircle size={40} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">Order Submitted! 🎉</h2>
            <div className="text-slate-500 dark:text-slate-400 text-sm mb-4">
              Your cart has been split into {success.length} purchase order{success.length !== 1 ? 's' : ''}:
            </div>
            <div className="flex flex-col gap-2 mb-8 text-left bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              {success.map((o, idx) => (
                <div key={idx} className="flex flex-col text-sm border-b border-slate-200 dark:border-slate-800 last:border-0 pb-2 last:pb-0 mb-2 last:mb-0">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {o.id?.startsWith('PO-') ? o.id : 'PO-' + o.id?.slice(-8).toUpperCase()}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs">Routed to {o.supplierName}</span>
                </div>
              ))}
            </div>
            <button onClick={() => { setSuccess(null); setIsCartOpen(false); }} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-md transition-colors">
              Back to Catalog
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30 dark:bg-slate-950">
              {cart.length === 0 ? (
                <div className="text-center py-20 px-5 text-slate-400 dark:text-slate-500">
                  <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag size={32} className="text-slate-300 dark:text-slate-600" />
                  </div>
                  <p className="font-bold text-slate-600 dark:text-slate-400 text-base">Your cart is empty</p>
                  <p className="text-sm mt-1.5">Browse the catalog to add items.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {cart.map((item, idx) => {
                    const up = item.quantity >= item.product.moq * 2 ? item.product.bulkPrice : item.product.price;
                    const isBulk = item.quantity >= item.product.moq * 2;
                    return (
                      <div key={idx} className="flex gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 transition-all hover:shadow-md animate-[fadeUp_0.3s_ease-out_both]" style={{ animationDelay: `${idx * 0.05}s` }}>
                        <div className="w-16 h-16 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 p-1 border border-slate-100 dark:border-slate-700/50">
                          <img src={item.product.images?.[0]} alt="" className="w-full h-full object-contain rounded-md" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{item.product.title}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5">
                            {item.color} • ₹{up.toLocaleString('en-IN')}/unit
                            {isBulk && <span className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 rounded text-[10px] font-bold">Bulk</span>}
                          </div>
                          <div className="flex items-center gap-3 mt-3">
                            <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-white dark:bg-slate-950">
                              <button onClick={() => updateCartQty(idx, item.quantity - 1)} className="px-2.5 py-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <Minus size={12} />
                              </button>
                              <span className="px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white border-x border-slate-200 dark:border-slate-700 min-w-[32px] text-center">
                                {item.quantity}
                              </span>
                              <button onClick={() => updateCartQty(idx, item.quantity + 1)} className="px-2.5 py-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <Plus size={12} />
                              </button>
                            </div>
                            <span className="font-bold text-slate-900 dark:text-white text-sm">₹{(up * item.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(idx)} className="text-slate-400 hover:text-rose-500 self-start transition-colors p-1">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Delivery Address</label>
                  <input type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                </div>
                <div className="flex justify-between items-center mb-5 p-4 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Order Total</span>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{totalUnits} units across {cart.length} item{cart.length !== 1 ? 's' : ''}</div>
                  </div>
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <button onClick={checkout} disabled={placing} className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2">
                  {placing ? 'Processing Order...' : 'Submit Commercial Order'} <ArrowRight size={18} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
