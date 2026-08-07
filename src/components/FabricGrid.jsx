import React from 'react';
import { useApp } from '../context/AppContext';
import { useScrollReveal } from '../hooks/useAnimations';
import { Star, ShoppingCart, Eye, Zap, Tag } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const FabricGrid = () => {
  const { products, addToCart, loading, activeCategory, setActiveCategory, searchQuery } = useApp();
  const navigate = useNavigate();
  const gridReveal = useScrollReveal({ threshold: 0.05 });
  const dynamicCats = Array.from(new Set(products.map(p => p.category))).filter(Boolean);
  const cats = ['All', ...dynamicCats];

  const filtered = products.filter(p => {
    if (activeCategory !== 'All' && p.category !== activeCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q);
    }
    return true;
  });

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div style={{ width: '40px', height: '40px', border: '3px solid var(--border)', borderTopColor: 'var(--brand-600)', borderRadius: '50%', margin: '0 auto 16px', animation: 'spin 0.8s linear infinite' }} />
      <p style={{ color: 'var(--slate-500)', fontWeight: 500 }}>Loading catalog...</p>
    </div>
  );

  return (
    <section id="products" style={{ marginBottom: '48px' }}>
      {/* Section Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)' }}>
            {activeCategory === 'All' ? 'Available Inventory' : activeCategory}
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>{filtered.length} products with direct distributor pricing</p>
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {cats.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 18px', borderRadius: 'var(--radius-full)', fontSize: '0.82rem', fontWeight: 600,
              background: activeCategory === cat ? 'var(--slate-900)' : 'var(--bg-card)',
              color: activeCategory === cat ? 'var(--bg-body)' : 'var(--slate-600)',
              border: `1.5px solid ${activeCategory === cat ? 'var(--slate-900)' : 'var(--border)'}`,
              cursor: 'pointer', transition: 'all 0.2s var(--ease-smooth)',
              boxShadow: activeCategory === cat ? 'var(--shadow-md)' : 'var(--shadow-subtle)'
            }}
            onMouseOver={e => { 
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
              if (activeCategory !== cat) { 
                e.currentTarget.style.borderColor = 'var(--slate-400)'; 
                e.currentTarget.style.background = 'var(--bg-subtle)'; 
              } 
            }}
            onMouseOut={e => { 
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              if (activeCategory !== cat) { 
                e.currentTarget.style.borderColor = 'var(--border)'; 
                e.currentTarget.style.background = 'var(--bg-card)'; 
              } 
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Dynamic Sections for Landing Page */}
      {activeCategory === 'All' && !searchQuery && filtered.length > 0 ? (
        <>
          {/* Trending This Week */}
          {filtered.filter(p => p.featured).length > 0 && (
            <div style={{ marginBottom: '48px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Zap size={22} color="var(--brand-500)" /> Trending This Week
                </h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {filtered.filter(p => p.featured).slice(0, 4).map(product => (
                  <ProductCard key={`trending-${product.id}`} product={product} />
                ))}
              </div>
            </div>
          )}

          {/* Most Popular */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Star size={22} color="#FBBF24" fill="#FBBF24" /> Most Popular
              </h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
              {[...filtered].sort((a, b) => (b.reviews || 0) - (a.reviews || 0)).slice(0, 4).map(product => (
                <ProductCard key={`popular-${product.id}`} product={product} />
              ))}
            </div>
          </div>

          {/* Recently Added */}
          {filtered.filter(p => p.isNew).length > 0 && (
            <div style={{ marginBottom: '48px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate-900)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Tag size={22} color="var(--indigo-500)" /> Recently Added
                </h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {filtered.filter(p => p.isNew).slice(0, 4).map(product => (
                  <ProductCard key={`new-${product.id}`} product={product} />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Filtered Products Grid (when searching or category selected) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--slate-800)' }}>
              {activeCategory === 'All' ? 'Search Results' : `${activeCategory} Collection`}
            </h3>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '72px 20px', background: 'var(--white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--slate-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <ShoppingCart size={28} color="var(--slate-300)" />
              </div>
              <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate-900)', marginBottom: '6px' }}>No products found</p>
              <p style={{ color: 'var(--slate-500)', fontSize: '0.88rem', marginBottom: '20px' }}>Try selecting a different category or clearing your search.</p>
              <button onClick={() => setActiveCategory('All')} className="btn btn-secondary">Show All Products</button>
            </div>
          ) : (
            <div
              ref={gridReveal.ref}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}
            >
              {filtered.map((product) => (
                <div key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

/* Extracted ProductCard for reuse */
export const ProductCard = ({ product }) => {
  const { addToCart } = useApp();
  const navigate = useNavigate();
  const [isHovered, React_useState] = React.useState(false);
  const setIsHovered = React_useState; // Keep existing naming
  
  // Each card reveals itself when scrolled into view
  const reveal = useScrollReveal({ threshold: 0.1, triggerOnce: true });
  
  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1] || primaryImage;

  return (
    <div 
      ref={reveal.ref}
      className="card" 
      style={{ 
        display: 'flex', flexDirection: 'column', height: '100%', 
        background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', 
        overflow: 'hidden', 
        transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.6s ease-out',
        transform: isHovered 
          ? 'translateY(-4px) scale(1.02)' 
          : (reveal.visible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)'),
        boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.08)' : 'var(--shadow-sm)',
        opacity: reveal.visible ? 1 : 0,
        willChange: 'transform, opacity'
      }}
    >
      {/* Image Area */}
      <div
        style={{
          position: 'relative', height: '240px', background: 'var(--slate-50)', overflow: 'hidden', cursor: 'pointer',
          borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
        onClick={() => navigate(`/product/${product.id}`)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={isHovered ? secondaryImage : primaryImage}
          alt={product.title}
          style={{
            maxWidth: '100%', maxHeight: '100%', objectFit: 'contain',
            transition: 'transform 0.5s var(--ease-smooth), opacity 0.3s ease',
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
          }}
        />

        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px' }}>
          {product.isNew && <span className="tag tag-brand" style={{ boxShadow: 'var(--shadow-sm)' }}><Zap size={10} /> NEW</span>}
          {product.featured && <span className="tag tag-amber" style={{ boxShadow: 'var(--shadow-sm)' }}><Star size={10} /> TRENDING</span>}
        </div>
        {product.bulkPrice < product.price && (
          <div style={{ position: 'absolute', bottom: '12px', right: '12px' }}>
            <span className="tag tag-green" style={{ boxShadow: 'var(--shadow-sm)' }}>
              <Tag size={10} /> Save {Math.round(((product.price - product.bulkPrice) / product.price) * 100)}%
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-600)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{product.brand}</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--slate-300)' }}>•</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>{product.category}</span>
        </div>

        <h3 onClick={() => navigate(`/product/${product.id}`)} style={{
          fontSize: '0.96rem', fontWeight: 700, marginBottom: '6px', lineHeight: 1.35, cursor: 'pointer', color: 'var(--slate-900)',
          transition: 'color 0.2s'
        }}
          onMouseOver={e => e.currentTarget.style.color = 'var(--brand-600)'}
          onMouseOut={e => e.currentTarget.style.color = 'var(--slate-900)'}
        >
          {product.title}
        </h3>
        <p style={{ fontSize: '0.76rem', color: 'var(--slate-500)', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.45 }}>{product.subtitle}</p>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', gap: '1px' }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < Math.floor(product.rating || 0) ? '#FBBF24' : 'none'} color={i < Math.floor(product.rating || 0) ? '#FBBF24' : '#D1D5DB'} />)}
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--slate-700)' }}>{product.rating}</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--slate-400)' }}>({(product.reviews || 0).toLocaleString()})</span>
        </div>

        {/* Price */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--slate-900)', letterSpacing: '-0.02em' }}>₹{product.price?.toLocaleString('en-IN')}</span>
            {product.bulkPrice < product.price && (
              <span style={{ fontSize: '0.78rem', color: 'var(--emerald-600)', fontWeight: 600 }}>Bulk: ₹{product.bulkPrice?.toLocaleString('en-IN')}</span>
            )}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--slate-400)', marginTop: '3px' }}>MOQ: {product.moq} {product.unit} • {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
          <button onClick={() => navigate(`/product/${product.id}`)} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
            <Eye size={14} /> Details
          </button>
          <button onClick={() => addToCart(product, product.moq, product.colors?.[0])} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            <ShoppingCart size={14} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
