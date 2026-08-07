import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Mic, ArrowRight, Search, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const { setSearchQuery, setIsAiOpen, products } = useApp();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Use all products for the slideshow
  const carouselProducts = products || [];

  useEffect(() => {
    if (carouselProducts.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % carouselProducts.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [carouselProducts.length]);

  return (
    <section style={{ marginBottom: '80px', position: 'relative' }}>
      <div style={{
        background: 'var(--bg-section)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-3xl)',
        padding: '80px 40px',
        textAlign: 'center',
        boxShadow: '0 4px 40px rgba(0,0,0,0.02)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Background Accents */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', height: '100%', background: 'radial-gradient(ellipse at top, rgba(102, 181, 161, 0.05), transparent 70%)', pointerEvents: 'none' }} />

        {/* Top Tag */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px', position: 'relative', zIndex: 1, opacity: 0, animation: 'slideUp 0.6s var(--ease-out) 0.1s forwards' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'var(--bg-subtle)', border: '1px solid var(--border)',
            padding: '8px 16px', borderRadius: 'var(--radius-full)',
            fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate-600)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
          }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', background: 'var(--brand-500)', borderRadius: '50%' }} />
            Global Textile Marketplace
          </div>
        </div>

        {/* Main Title */}
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto', opacity: 0, animation: 'slideUp 0.6s var(--ease-out) 0.2s forwards' }}>
          <h1 style={{
            fontSize: '4.8rem', fontWeight: 700, color: 'var(--slate-900)',
            lineHeight: 1.05, marginBottom: '24px', letterSpacing: '-0.04em'
          }}>
            Source Textiles with <br />
            <span style={{ color: 'var(--emerald-500)' }}>Intelligent Precision</span>
          </h1>

          <p style={{ color: 'var(--slate-500)', fontSize: '1.2rem', lineHeight: 1.6, marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px auto', opacity: 0, animation: 'slideUp 0.6s var(--ease-out) 0.3s forwards' }}>
            Bypass the noise. Use plain language to instantly match with verified manufacturers, compare specs, and secure bulk orders.
          </p>

          {/* Centered Search Bar */}
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-full)',
            padding: '8px 8px 8px 24px', display: 'flex', alignItems: 'center', gap: '12px',
            boxShadow: '0 12px 36px rgba(102, 181, 161, 0.15)', maxWidth: '640px', margin: '0 auto 24px auto',
            transition: 'all 0.3s ease',
            opacity: 0, animation: 'slideUp 0.6s var(--ease-out) 0.4s forwards'
          }}>
            <Search size={20} color="var(--emerald-500)" />
            <input
              type="text"
              placeholder="E.g. 'I need 500m of organic cotton for summer shirts'"
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: 'var(--slate-800)', fontSize: '1rem' }}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button className="btn btn-brand" style={{ borderRadius: 'var(--radius-full)', padding: '12px 28px', fontSize: '0.95rem' }}>
              Search Catalog
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '12px', opacity: 0, animation: 'slideUp 0.6s var(--ease-out) 0.5s forwards' }}>
            <button onClick={() => setIsAiOpen(true)} className="flex items-center gap-2 text-emerald-600 dark:text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold text-[0.95rem] transition-colors bg-transparent border-none cursor-pointer p-0">
              <Sparkles size={16} /> Try the AI Sourcing Agent
            </button>
            <button className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 font-semibold text-[0.95rem] transition-colors bg-transparent border-none cursor-pointer p-0">
              <Play size={16} /> Watch Demo
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Coverflow Product Slideshow */}
      {carouselProducts.length > 0 && (
        <div style={{ 
          height: '320px', marginTop: '-40px', padding: '0 40px', 
          position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '-40px auto 0 auto',
          display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: '1200px',
          overflow: 'hidden'
        }}>
          {carouselProducts.map((prod, idx) => {
            let offset = idx - currentSlide;
            const half = Math.floor(carouselProducts.length / 2);
            if (offset > half) offset -= carouselProducts.length;
            else if (offset < -half) offset += carouselProducts.length;

            const isVisible = Math.abs(offset) <= 1;
            const isCenter = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;

            return (
              <div 
                key={prod.id} 
                onClick={() => isCenter ? navigate(`/product/${prod.id}`) : setCurrentSlide(idx)}
                style={{
                  position: 'absolute',
                  width: '100%',
                  maxWidth: '700px',
                  height: isCenter ? '320px' : '240px',
                  borderRadius: '28px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  // Ultra-modern spring physics and heavy scaling for depth
                  transform: `translateX(${offset * 380}px) scale(${isCenter ? 1 : 0.7}) perspective(1000px) rotateY(${offset * -15}deg)`,
                  opacity: isVisible ? (isCenter ? 1 : 0.3) : 0,
                  filter: isCenter ? 'blur(0px) brightness(1)' : 'blur(8px) brightness(0.6)',
                  zIndex: isCenter ? 10 : 5,
                  pointerEvents: isVisible ? 'auto' : 'none',
                  // Apple-like fluid spring transition
                  transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  boxShadow: isCenter 
                    ? '0 30px 60px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.2)' 
                    : '0 10px 30px rgba(0,0,0,0.1)',
                  // Performance optimizations
                  willChange: 'transform, opacity, filter',
                  visibility: isVisible ? 'visible' : 'hidden',
                  backfaceVisibility: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  background: 'var(--slate-100)', zIndex: -1
                }} className="dark:bg-slate-800" />
                
                <img 
                  src={prod.images?.[0] || 'https://via.placeholder.com/800'} 
                  alt={prod.title} 
                  style={{ 
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
                    transform: isCenter ? 'scale(1.02)' : 'scale(1)'
                  }} 
                />
                
                {/* Glassmorphic Gradient Overlay & Details - Smooth reveal */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, width: '100%',
                  background: 'linear-gradient(to top, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.5) 60%, transparent 100%)',
                  padding: '40px 32px 24px 32px',
                  display: 'flex', flexDirection: 'column', gap: '8px',
                  opacity: isCenter ? 1 : 0,
                  transform: isCenter ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
                  transitionDelay: isCenter ? '0.2s' : '0s', // slight delay for reveal effect
                  pointerEvents: 'none'
                }}>
                  <div style={{ 
                    color: '#FFF', 
                    fontSize: '1.4rem', 
                    fontWeight: 800, 
                    whiteSpace: 'nowrap', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis'
                  }}>
                    {prod.title}
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    gap: '16px'
                  }}>
                    <span style={{ color: 'rgba(255,255,255,0.95)', fontSize: '1.1rem', fontWeight: 600 }}>
                      ₹{prod.price?.toLocaleString('en-IN')} / {prod.unit}
                    </span>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      background: 'var(--emerald-500)', 
                      color: 'white',
                      padding: '4px 12px', 
                      borderRadius: '12px', 
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {prod.category}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
