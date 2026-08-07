import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, RotateCcw, Plus, Minus, Store, ChevronRight, Zap, Bot, Sparkles } from 'lucide-react';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, setIsAiOpen, currentUser, submitReview } = useApp();

  const p = products?.find(prod => prod.id === id);

  const [activeImg, setActiveImg] = useState('');
  const [selectedColor, setSelectedColor] = useState('Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');
  
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Zoom state
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: 'center', transform: 'scale(1)' });
  const [isZooming, setIsZooming] = useState(false);

  useEffect(() => {
    if (p) {
      setActiveImg(p.images?.[0] || '');
      setSelectedColor(p.colors?.[0] || 'Standard');
      setQuantity(p.moq || 1);
    }
  }, [p]);

  if (!p) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Product Not Found</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary">Return Home</button>
      </div>
    );
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    setSubmittingReview(true);
    await submitReview(p.id, reviewRating, reviewComment);
    setReviewComment('');
    setReviewRating(5);
    setSubmittingReview(false);
  };

  const numQty = Math.max(p.moq, Number(quantity) || p.moq);
  const unitPrice = numQty >= (p.moq * 2) ? p.bulkPrice : p.price;
  const totalPrice = unitPrice * numQty;
  const specs = p.specs ? Object.entries(p.specs) : [];

  const backToCatalog = () => {
    navigate(-1);
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)'
    });
  };

  const handleMouseEnter = () => setIsZooming(true);
  
  const handleMouseLeave = () => {
    setIsZooming(false);
    setZoomStyle({ transformOrigin: 'center', transform: 'scale(1)' });
  };

  return (
    <div className="selectable" style={{ paddingBottom: '60px', animation: 'fadeUp 0.4s var(--ease-out)' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <button onClick={backToCatalog} className="btn btn-secondary btn-sm" style={{ gap: '6px' }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--slate-400)' }}>
          <span>Marketplace</span>
          <ChevronRight size={12} />
          <span>{p.category}</span>
          <ChevronRight size={12} />
          <span style={{ color: 'var(--slate-700)', fontWeight: 700 }}>{p.brand}</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '48px' }}>
        
        {/* Left Column */}
        <div>
          <div 
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[28px] p-8 text-center mb-4 min-h-[400px] flex items-center justify-center shadow-lg dark:shadow-none transition-colors overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ cursor: isZooming ? 'zoom-in' : 'default' }}
          >
            <img 
              src={activeImg || p.images?.[0]} 
              alt={p.title} 
              style={{ 
                width: '100%', 
                height: '100%', 
                maxHeight: '360px',
                objectFit: 'contain', 
                transition: isZooming ? 'none' : 'transform 0.4s var(--ease-out)',
                ...zoomStyle
              }} 
            />
          </div>

          {p.images && p.images.length > 1 && (
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              {p.images.map((imgUrl, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(imgUrl)}
                  style={{
                    width: '72px', height: '72px', borderRadius: 'var(--radius-md)',
                    border: `2px solid ${activeImg === imgUrl ? 'var(--brand-600)' : 'var(--border)'}`,
                    overflow: 'hidden', cursor: 'pointer', background: 'var(--white)', padding: '6px',
                    transition: 'all 0.2s var(--ease-smooth)'
                  }}
                  onMouseOver={e => { if (activeImg !== imgUrl) e.currentTarget.style.borderColor = 'var(--brand-300)'; }}
                  onMouseOut={e => { if (activeImg !== imgUrl) e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  <img src={imgUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-md p-4 text-center border border-slate-200 dark:border-slate-700">
              <ShieldCheck size={20} className="text-emerald-600 dark:text-emerald-500 mx-auto mb-2" />
              <div className="text-[0.78rem] font-bold text-slate-900 dark:text-white">Official Warranty</div>
              <div className="text-[0.7rem] text-slate-500 dark:text-slate-400">{p.warranty || '1 Year Standard'}</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-md p-4 text-center border border-slate-200 dark:border-slate-700">
              <Truck size={20} className="text-emerald-600 dark:text-emerald-500 mx-auto mb-2" />
              <div className="text-[0.78rem] font-bold text-slate-900 dark:text-white">B2B Delivery</div>
              <div className="text-[0.7rem] text-slate-500 dark:text-slate-400">Insured Bulk Freight</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-md p-4 text-center border border-slate-200 dark:border-slate-700">
              <RotateCcw size={20} className="text-emerald-600 dark:text-emerald-500 mx-auto mb-2" />
              <div className="text-[0.78rem] font-bold text-slate-900 dark:text-white">30-Day Returns</div>
              <div className="text-[0.7rem] text-slate-500 dark:text-slate-400">Distributor Backed</div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[28px] p-9 shadow-xl dark:shadow-none relative transition-colors">
          
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold">{p.brand}</span>
            <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-semibold">{p.category}</span>
            {p.inStock && <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-800/40 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs font-semibold flex items-center gap-1"><Zap size={10} /> In Stock ({p.stock})</span>}
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3 leading-tight">
            {p.title}
          </h1>

          <p className="text-[0.95rem] text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            {p.subtitle || p.description}
          </p>

          <div className="flex items-center gap-2 text-[0.85rem] text-slate-600 dark:text-slate-400 mb-7 pb-5 border-b border-slate-200 dark:border-slate-700">
            <Store size={18} className="text-slate-400" />
            <span>Supplier: <strong className="text-slate-900 dark:text-white">{p.supplierName}</strong></span>
            <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-800/40 text-emerald-700 dark:text-emerald-400 rounded-lg text-[0.68rem] font-semibold">Verified Partner</span>
          </div>

          {/* Pricing Table */}
          <div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 mb-7">
            <div className="text-[0.75rem] font-extrabold text-slate-400 dark:text-slate-500 uppercase mb-3 tracking-widest">Wholesale Tiers</div>
            
            <div className="grid grid-cols-2 gap-4 items-center">
              <div>
                <div className="text-[0.8rem] text-slate-500 dark:text-slate-400 font-medium">Standard ({p.moq} - {p.moq * 2 - 1} units)</div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">₹{p.price?.toLocaleString('en-IN')} <span className="text-[0.8rem] font-medium text-slate-400 dark:text-slate-500">/ unit</span></div>
              </div>
              <div className="border-l border-slate-200 dark:border-slate-700 pl-5">
                <div className="text-[0.8rem] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">Bulk ({p.moq * 2}+ units) <Zap size={12} /></div>
                <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">₹{p.bulkPrice?.toLocaleString('en-IN')} <span className="text-[0.8rem] font-medium text-emerald-500/70 dark:text-emerald-400/70">/ unit</span></div>
              </div>
            </div>
          </div>

          {p.colors && p.colors.length > 0 && (
            <div className="mb-7">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Color Variant</label>
              <div className="flex gap-2.5 flex-wrap">
                {p.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-5 py-2.5 rounded-full text-[0.85rem] font-bold transition-all duration-200 border-2
                      ${selectedColor === color 
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-500 dark:text-slate-900 dark:border-emerald-500' 
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:border-slate-600'
                      }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Order Quantity (MOQ: {p.moq})</label>
            <div className="flex items-center gap-6">
              <div className="flex items-center border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-slate-800">
                <button onClick={() => setQuantity(Math.max(p.moq, numQty - 1))} className="px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  <Minus size={16} />
                </button>
                <input
                  type="number" value={quantity}
                  onChange={e => setQuantity(e.target.value === '' ? '' : Number(e.target.value))}
                  onBlur={() => setQuantity(Math.max(p.moq, Number(quantity) || p.moq))}
                  className="w-[72px] text-center border-none outline-none font-extrabold text-[1.05rem] text-slate-900 dark:text-white bg-transparent border-x border-slate-200 dark:border-slate-700"
                />
                <button onClick={() => setQuantity(numQty + 1)} className="px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  <Plus size={16} />
                </button>
              </div>

              <div>
                <div className="text-[0.8rem] text-slate-400 dark:text-slate-500 font-semibold mb-0.5">Total ({quantity} units)</div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">₹{totalPrice.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mb-6">
            <button onClick={() => addToCart(p, numQty, selectedColor)} className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-500/25">
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button onClick={() => setIsAiOpen(true)} className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold px-6 rounded-xl transition-all" title="Open Global AI Assistant">
              <Bot size={18} /> Global AI
            </button>
          </div>

          {/* Embedded Product AI Chat */}
          <ProductAIChat product={p} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-2xl)', padding: '36px', boxShadow: 'var(--shadow-lg)' }}>
        
        <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid var(--border)', paddingBottom: '16px', marginBottom: '32px' }}>
          {[
            { id: 'specs', label: 'Product Specs' },
            { id: 'supplier', label: 'Supplier Info' },
            { id: 'reviews', label: `Reviews (${p.reviews || 0})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                fontSize: '1rem', fontWeight: activeTab === tab.id ? 800 : 500,
                color: activeTab === tab.id ? 'var(--brand-600)' : 'var(--slate-500)',
                borderBottom: `3px solid ${activeTab === tab.id ? 'var(--brand-600)' : 'transparent'}`,
                paddingBottom: '14px', marginBottom: '-18px', cursor: 'pointer',
                transition: 'all 0.2s var(--ease-smooth)'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ minHeight: '200px', animation: 'fadeIn 0.3s var(--ease-out)' }}>
          {activeTab === 'specs' && (
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '20px' }}>Hardware Specifications</h3>
              {specs.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {specs.map(([key, val]) => (
                    <div key={key} style={{ padding: '16px 20px', background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', border: '1px solid var(--border)' }}>
                      <span style={{ fontSize: '0.88rem', color: 'var(--slate-500)', textTransform: 'capitalize', fontWeight: 500 }}>{key}</span>
                      <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--slate-900)' }}>{val}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--slate-500)', fontSize: '0.95rem', lineHeight: 1.6 }}>{p.description}</p>
              )}
            </div>
          )}

          {activeTab === 'supplier' && (
            <div style={{ maxWidth: '640px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '16px' }}>{p.supplierName}</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--slate-600)', marginBottom: '20px', lineHeight: 1.7 }}>
                Official hardware distributor. All items ship directly from certified warehouses with manufacturer backed warranties and inspection certifications.
              </p>
              <div style={{ display: 'flex', gap: '14px' }}>
                <span className="tag tag-green" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Verified Reseller</span>
                <span className="tag tag-slate" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>ISO 9001 Certified</span>
                <span className="tag tag-slate" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Net 30 Invoicing Eligible</span>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--slate-900)' }}>{(p.rating || 4.8).toFixed(1)}</div>
                <div>
                  <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill={i < Math.floor(p.rating || 5) ? '#FBBF24' : 'none'} color={i < Math.floor(p.rating || 5) ? '#FBBF24' : '#CBD5E1'} />
                    ))}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--slate-400)' }}>Based on {(p.reviews || 0).toLocaleString()} verified B2B buyer ratings</div>
                </div>
              </div>

              <div style={{ marginBottom: '32px' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Leave a Review</h4>
                {!currentUser ? (
                  <div style={{ padding: '16px', background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', color: 'var(--slate-600)', fontSize: '0.9rem' }}>
                    Please log in to submit a review.
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} style={{ background: 'var(--slate-50)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star 
                          key={star} size={24} 
                          fill={star <= reviewRating ? '#FBBF24' : 'none'} 
                          color={star <= reviewRating ? '#FBBF24' : '#CBD5E1'} 
                          style={{ cursor: 'pointer' }}
                          onClick={() => setReviewRating(star)} 
                        />
                      ))}
                    </div>
                    <textarea 
                      value={reviewComment}
                      onChange={e => setReviewComment(e.target.value)}
                      placeholder="Write your review here..."
                      required
                      style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', minHeight: '80px', marginBottom: '16px', fontFamily: 'inherit' }}
                    />
                    <button type="submit" disabled={submittingReview} className="btn btn-brand btn-sm">
                      {submittingReview ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </form>
                )}
              </div>

              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Recent Reviews</h4>
                {p.reviewList && p.reviewList.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {p.reviewList.slice().reverse().map(rev => (
                      <div key={rev.id} style={{ padding: '16px', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <span style={{ fontWeight: 600, color: 'var(--slate-800)' }}>{rev.userName}</span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--slate-400)' }}>{new Date(rev.date).toLocaleDateString()}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < rev.rating ? '#FBBF24' : 'none'} color={i < rev.rating ? '#FBBF24' : '#CBD5E1'} />
                          ))}
                        </div>
                        <p style={{ fontSize: '0.95rem', color: 'var(--slate-600)', margin: 0, lineHeight: 1.5 }}>{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--slate-500)', fontSize: '0.9rem' }}>No reviews yet. Be the first to review this product!</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Embedded Product AI Chat component
const ProductAIChat = ({ product }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Simulate AI response customized for this product
    setTimeout(() => {
      let reply = `That's a great question about the ${product.title}. `;
      const query = input.toLowerCase();

      if (query.includes('moq') || query.includes('minimum')) {
        reply += `The minimum order quantity is ${product.moq} ${product.unit}.`;
      } else if (query.includes('price') || query.includes('cost')) {
        reply += `The standard price is ₹${product.price} per ${product.unit.replace(/s$/, '')}, but drops to ₹${product.bulkPrice} for orders over ${product.moq * 2} ${product.unit}.`;
      } else if (query.includes('supplier') || query.includes('who')) {
        reply += `This is supplied directly by ${product.supplierName}, a verified partner on our platform.`;
      } else if (query.includes('color') || query.includes('variants')) {
        reply += `It comes in the following colors: ${product.colors ? product.colors.join(', ') : 'Standard'}.`;
      } else if (query.includes('material') || query.includes('made of') || query.includes('fabric')) {
        const material = product.specs?.['Material/Blend'] || product.specs?.['Material'] || 'a premium blend';
        reply += `It is made of ${material}.`;
      } else if (query.includes('weight') || query.includes('gsm') || query.includes('heavy') || query.includes('light')) {
        const weight = product.specs?.['GSM/Weight'] || product.specs?.['Weight'] || 'standard weight';
        reply += `The weight/GSM for this product is ${weight}.`;
      } else {
        reply += `Based on the specs, it is a high-quality ${product.category.toLowerCase().replace(/s$/, '')} ideal for bulk manufacturing. Do you need any specific technical details?`;
      }

      setMessages(prev => [...prev, { role: 'ai', content: reply }]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-5 mt-4">
      <div className="flex items-center gap-2 mb-4 text-sm font-bold text-emerald-600 dark:text-emerald-500">
        <Sparkles size={16} /> Ask AI about {product.title}
      </div>

      {messages.length > 0 && (
        <div className="flex flex-col gap-3 mb-4 max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
          {messages.map((msg, i) => (
            <div key={i} className={`px-3.5 py-2.5 rounded-xl max-w-[90%] text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'self-end bg-emerald-600 text-white' 
                : 'self-start bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
            }`}>
              {msg.content}
            </div>
          ))}
          {loading && (
            <div className="self-start bg-white dark:bg-slate-700 text-slate-400 dark:text-slate-400 border border-slate-200 dark:border-slate-600 px-3.5 py-2.5 rounded-xl text-sm">
              Thinking...
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="E.g. What is the minimum order quantity?" 
          className="flex-1 px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
        />
        <button type="submit" disabled={loading} className="btn btn-brand px-6 whitespace-nowrap">
          Ask
        </button>
      </form>
    </div>
  );
};
