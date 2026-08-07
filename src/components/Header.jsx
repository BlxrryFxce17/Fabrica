import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, UserCircle, Search, ChevronDown, Hexagon, Sun, Moon } from 'lucide-react';

export const Header = () => {
  const { role, cart, setIsCartOpen, setIsAiOpen, setIsAuthOpen, currentUser, searchQuery, setSearchQuery, products, logout, theme, toggleTheme } = useApp();
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const totalCartUnits = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const activeRole = role || currentUser?.role || 'buyer';

  // Dynamically derive categories from the actual products in the database
  const categories = Array.from(new Set(products?.map(p => p.category) || [])).filter(Boolean);

  const handleCategoryClick = (cat) => {
    navigate(`/search?cat=${encodeURIComponent(cat)}`);
    setIsCatOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#050a1a]/90 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 transition-all duration-300 shadow-sm dark:shadow-none" style={{
      padding: '0 48px',
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-sans)'
    }}>
      {/* Left: Brand & Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>

        {/* Brand Logo */}
        <div onClick={() => { navigate('/'); setSearchQuery(''); }} style={{
          display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
        }}>
          <div style={{
            width: '70px', height: '70px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden'
          }}>
            <img 
              src="/fabrica_logo-removebg-preview.png" 
              alt="Fabrica Logo" 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
            />
          </div>
          <div className="font-sans text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600 dark:from-emerald-300 dark:to-emerald-500" style={{ letterSpacing: '-0.05em' }}>
            Fabrica
          </div>
        </div>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
          {activeRole !== 'supplier' ? (
            <>
              <div style={{ position: 'relative' }} onMouseLeave={() => setIsCatOpen(false)}>
                <div onMouseEnter={() => setIsCatOpen(true)} className="flex items-center gap-1.5 cursor-pointer text-[15px] font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors py-2">
                  Categories <ChevronDown size={14} style={{ opacity: 0.5, transform: isCatOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                </div>
                {isCatOpen && (
                  <div style={{ position: 'absolute', top: '100%', left: '-10px', paddingTop: '4px', zIndex: 10 }}>
                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 min-w-[160px] shadow-lg shadow-slate-200/50 dark:shadow-none">
                      {categories.length > 0 ? categories.map(cat => (
                        <div key={cat} onClick={() => handleCategoryClick(cat)} className="px-3 py-2 cursor-pointer rounded-md text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors">
                          {cat}
                        </div>
                      )) : (
                        <div className="px-3 py-2 text-sm text-slate-400">No categories found</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div onClick={() => navigate('/search')} className="cursor-pointer text-[15px] font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                Marketplace
              </div>
            </>
          ) : (
            <>
              <div onClick={() => navigate('/dashboard')} className="cursor-pointer text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1.5 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors">
                Supplier Portal
              </div>
            </>
          )}
          {currentUser && activeRole !== 'supplier' && (
            <div onClick={() => navigate('/dashboard')} className="cursor-pointer text-[15px] font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              {activeRole === 'buyer' ? 'Account' : 'Dashboard'}
            </div>
          )}
        </nav>
      </div>

      {/* Center Empty Space to maintain space-between */}
      <div style={{ flex: 1 }}></div>

      {/* Right: Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button onClick={toggleTheme} className="w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow">
          {theme === 'dark' ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
        </button>

        {currentUser && activeRole !== 'supplier' && (
          <button onClick={() => { setIsCartOpen(true); setIsAiOpen(false); }} className="relative w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow">
            <ShoppingCart size={18} strokeWidth={2.5} />
            {totalCartUnits > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[11px] font-bold min-w-[20px] h-[20px] rounded-full flex items-center justify-center shadow-md">
                {totalCartUnits}
              </span>
            )}
          </button>
        )}

        {!currentUser ? (
          <div className="flex items-center gap-4 ml-4">
            <button onClick={() => navigate('/login')} className="px-5 py-2.5 text-[15px] font-bold text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 transition-colors">
              Log in
            </button>
            <button onClick={() => navigate('/account')} className="px-6 py-2.5 text-[15px] font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              Get Started
            </button>
          </div>
        ) : (
          <div className="relative ml-4">
            <div
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-3 cursor-pointer bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 px-3 py-2 rounded-full transition-all duration-300 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-black text-sm shadow-inner">
                {(currentUser.name || 'U').charAt(0).toUpperCase()}
              </div>
              <span className="text-[15px] font-bold text-slate-700 dark:text-slate-200 pr-1">{currentUser.name || 'Account'}</span>
              <ChevronDown size={16} className="text-slate-400" />
            </div>

            {isUserMenuOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2 min-w-[200px] shadow-lg shadow-slate-200/50 dark:shadow-none z-50">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700 mb-1">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{currentUser.name}</div>
                  <div className="text-xs text-slate-500 capitalize">{activeRole}</div>
                </div>

                <div onClick={() => { navigate('/profile'); setIsUserMenuOpen(false); }} className="px-3 py-2 cursor-pointer rounded-md text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors">
                  My Profile
                </div>

                <div onClick={() => { navigate('/dashboard'); setIsUserMenuOpen(false); }} className="px-3 py-2 cursor-pointer rounded-md text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors">
                  {activeRole === 'buyer' ? 'Account' : 'Dashboard'}
                </div>

                <div onClick={() => { logout(); setIsUserMenuOpen(false); navigate('/'); }} className="px-3 py-2 cursor-pointer rounded-md text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  Sign out
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
