import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles, Filter, CheckCircle2, ChevronDown, Star, ShoppingCart, Eye } from 'lucide-react';

import { useScrollReveal } from '../hooks/useAnimations';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  
  const reveal = useScrollReveal({ threshold: 0.1, triggerOnce: true });
  
  return (
    <div 
      ref={reveal.ref}
      onClick={() => navigate(`/product/${product.id}`)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`flex flex-col h-full bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 cursor-pointer`}
      style={{
        transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.6s ease-out',
        transform: isHovered 
          ? 'translateY(-4px) scale(1.02)' 
          : (reveal.visible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)'),
        boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.08)' : 'var(--shadow-sm)',
        opacity: reveal.visible ? 1 : 0,
        willChange: 'transform, opacity'
      }}
    >
      {/* Image */}
      <div className="relative h-56 bg-slate-100 dark:bg-slate-900">
        <img 
          src={product.images?.[0]} 
          alt={product.title} 
          className="w-full h-full object-cover opacity-90 dark:opacity-80 transition-opacity duration-200"
        />
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-slate-800 dark:text-white text-xs font-semibold px-2.5 py-1 rounded-xl border border-white/50 dark:border-slate-700">
            {product.category}
          </span>
          {product.stock > 0 && (
            <span className="bg-emerald-100/80 dark:bg-emerald-500/20 backdrop-blur-sm text-emerald-700 dark:text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-xl border border-emerald-200/50 dark:border-emerald-500/30">
              In Stock
            </span>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex flex-col flex-1">
        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">{product.brand}</div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2 leading-snug">{product.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
          {product.subtitle}
        </p>

        {/* Footer (Price & Actions) */}
        <div className="mt-auto flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-slate-900 dark:text-white">₹{product.price} <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">/ m</span></div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">MOQ {product.moq} m</div>
          </div>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <Eye size={14} />
            </button>
            <button className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-colors">
              <ShoppingCart size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Marketplace = () => {
  const { products, searchQuery, setSearchQuery } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCat = searchParams.get('cat');
  
  const [selectedCats, setSelectedCats] = useState(urlCat ? [urlCat] : []);
  const [minRating, setMinRating] = useState(0);
  const MAX_PRICE = 10000;
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(MAX_PRICE);

  React.useEffect(() => {
    if (urlCat && !selectedCats.includes(urlCat)) {
      setSelectedCats(prev => [...new Set([...prev, urlCat])]);
    }
  }, [urlCat]);

  const categories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);

  const filtered = products.filter(p => {
    if (selectedCats.length > 0 && !selectedCats.includes(p.category)) return false;
    if (minRating > 0 && (p.rating || 0) < minRating) return false;
    if (priceMin > 0 && p.price < priceMin) return false;
    if (priceMax < MAX_PRICE && p.price > priceMax) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    }
    return true;
  });

  const toggleCat = (cat) => {
    setSelectedCats(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      

      {/* Modern Header Section */}
      <div className="relative pt-20 pb-16 px-8 md:px-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50 backdrop-blur-md transition-colors overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-center justify-between">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              Marketplace
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              {filtered.length} verified premium listings from top global mills.
            </p>
          </div>

          <div className="flex-1 w-full max-w-xl">
            {/* Search Bar */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
                <div className="pl-5 text-slate-400 dark:text-slate-500">
                  <Search size={20} />
                </div>
                <input 
                  type="text" 
                  placeholder="Search fabrics, materials, suppliers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-4 px-4 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none text-base font-medium"
                />
                <div className="pr-2">
                  <button className="px-6 py-2.5 bg-slate-900 dark:bg-emerald-500 hover:bg-slate-800 dark:hover:bg-emerald-600 text-white font-bold rounded-xl shadow-sm transition-all text-sm">
                    Search
                  </button>
                </div>
              </div>
            </div>

            {/* Fresh Smart Search Mode Chip */}
            <div className="mt-4 flex items-center gap-4 px-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-full border border-emerald-200 dark:border-emerald-800 shadow-sm cursor-pointer hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Smart Match Mode
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: Sidebar + Grid */}
      <div className="flex flex-col md:flex-row px-8 md:px-16 py-10 gap-10 max-w-[1600px] mx-auto">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 shrink-0">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Filter size={18} className="text-emerald-500" /> Filters
            </h3>
            {(selectedCats.length > 0 || minRating > 0 || priceMin > 0 || priceMax < MAX_PRICE) && (
              <button onClick={() => { setSelectedCats([]); setMinRating(0); setPriceMin(0); setPriceMax(MAX_PRICE); }} className="text-xs text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 font-medium">
                Reset All
              </button>
            )}
          </div>

          <div className="mb-8">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-4">
              Categories
            </h4>
            <div className="flex flex-col gap-3">
              {categories.map(cat => (
                <label key={cat} onClick={() => toggleCat(cat)} className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${selectedCats.includes(cat) ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-slate-600 bg-transparent'}`} style={{ width: '18px', height: '18px' }}>
                    {selectedCats.includes(cat) && <CheckCircle2 size={14} className="text-white" strokeWidth={3} />}
                  </div>
                  <span className={`text-sm transition-colors ${selectedCats.includes(cat) ? 'text-slate-900 dark:text-white font-medium' : 'text-slate-600 dark:text-slate-400'}`}>
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-8">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-4">
              Customer Reviews
            </h4>
            <div className="flex flex-col gap-2.5">
              {[4, 3, 2, 1].map(rating => (
                <label key={rating} onClick={() => setMinRating(minRating === rating ? 0 : rating)} className="flex items-center gap-2 cursor-pointer">
                  <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-all ${minRating === rating ? 'border-emerald-500' : 'border-slate-300 dark:border-slate-600'}`} style={{ width: '18px', height: '18px' }}>
                    {minRating === rating && <div className="w-2 h-2 rounded-full bg-emerald-500" />}
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300 dark:text-slate-700'} />
                    ))}
                    <span className="text-sm text-slate-500 dark:text-slate-400 ml-1">& Up</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="mb-8">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-4">
              Price Range (₹)
            </h4>

            {/* Min / Max Labels */}
            <div className="flex justify-between mb-3">
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">₹{priceMin.toLocaleString()}</span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{priceMax >= MAX_PRICE ? 'Any' : '₹' + priceMax.toLocaleString()}</span>
            </div>

            {/* Dual Slider Track */}
            <div className="relative h-8 flex items-center">
              {/* Track background */}
              <div style={{
                position: 'absolute', left: 0, right: 0, height: '4px',
                background: `linear-gradient(to right,
                  rgba(148, 163, 184, 0.2) 0%,
                  rgba(148, 163, 184, 0.2) ${(priceMin / MAX_PRICE) * 100}%,
                  #10B981 ${(priceMin / MAX_PRICE) * 100}%,
                  #10B981 ${(priceMax / MAX_PRICE) * 100}%,
                  rgba(148, 163, 184, 0.2) ${(priceMax / MAX_PRICE) * 100}%,
                  rgba(148, 163, 184, 0.2) 100%)`,
                borderRadius: '2px', pointerEvents: 'none'
              }} />

              {/* Min thumb */}
              <input type="range" min={0} max={MAX_PRICE} step={50} value={priceMin}
                onChange={e => { const v = Math.min(Number(e.target.value), priceMax - 50); setPriceMin(v); }}
                style={{
                  position: 'absolute', width: '100%', height: '4px',
                  WebkitAppearance: 'none', appearance: 'none',
                  background: 'transparent', outline: 'none', cursor: 'pointer', zIndex: 2
                }}
              />

              {/* Max thumb */}
              <input type="range" min={0} max={MAX_PRICE} step={50} value={priceMax}
                onChange={e => { const v = Math.max(Number(e.target.value), priceMin + 50); setPriceMax(v); }}
                style={{
                  position: 'absolute', width: '100%', height: '4px',
                  WebkitAppearance: 'none', appearance: 'none',
                  background: 'transparent', outline: 'none', cursor: 'pointer', zIndex: 2
                }}
              />
            </div>

            {/* Tick hints */}
            <div className="flex justify-between mt-1.5">
              {['₹0', '₹2.5k', '₹5k', '₹7.5k', '₹10k+'].map(l => (
                <span key={l} className="text-[10px] text-slate-400 dark:text-slate-500">{l}</span>
              ))}
            </div>
          </div>

        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Showing {filtered.length} fabrics
            </span>
            <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-1.5 rounded-full cursor-pointer shadow-sm">
              <span className="text-sm text-slate-700 dark:text-slate-300">Sort by: <strong>Relevance</strong></span>
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 px-5 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-3xl">
              <Search size={40} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />
              <p className="text-xl font-bold text-slate-900 dark:text-white mb-2">No matches found</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(product => (
                <div key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
