import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FabricGrid } from './components/FabricGrid';
import { TexAIAssistant } from './components/TexAIAssistant';
import { CartDrawer } from './components/CartDrawer';
import { BuyerDashboard } from './components/BuyerDashboard';
import { SupplierDashboard } from './components/SupplierDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { ProductDetailPage } from './components/ProductDetailPage';
import { LoginPage } from './components/LoginPage';
import { Marketplace } from './components/Marketplace';
import { LandingPage } from './components/LandingPage';
import { Footer } from './components/Footer';
import { InvoicePage } from './components/InvoicePage';
import { ProfilePage } from './components/ProfilePage';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Bot, X, Sparkles, MessageCircle } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainLayout = () => {
  const { role, isAiOpen, setIsAiOpen, isCartOpen, currentUser, login, searchQuery, setIsAuthOpen } = useApp();
  const [showTip, setShowTip] = useState(true);
  const { pathname } = useLocation();
  
  React.useEffect(() => {
    setShowTip(true);
    const timer = setTimeout(() => setShowTip(false), 5000);
    return () => clearTimeout(timer);
  }, [pathname]);

  const authRoutes = ['/login', '/account'];
  const isAuthPage = authRoutes.includes(pathname);
  const isInvoicePage = pathname.startsWith('/invoice');
  const showGlobalLayout = !isAuthPage && !isInvoicePage;

  const activeRole = role || currentUser?.role || 'buyer';
  const isAuthenticated = !!currentUser;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-body)' }}>
      <ScrollToTop />
      {showGlobalLayout && <Header />}

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={
            !isAuthenticated ? (
              <LandingPage />
            ) : (
              <div className="container" style={{ paddingTop: '24px', paddingBottom: '40px' }}>
                {activeRole === 'buyer' ? (
                  <>
                    <Hero />
                    <FabricGrid />
                  </>
                ) : activeRole === 'supplier' ? (
                  <SupplierDashboard />
                ) : (
                  <AdminDashboard />
                )}
              </div>
            )
          } />
          
          <Route path="/search" element={<Marketplace />} />
          
          <Route path="/product/:id" element={
            <div className="container" style={{ paddingTop: '24px', paddingBottom: '40px' }}>
              <ProductDetailPage />
            </div>
          } />
          
          <Route path="/invoice/:id" element={
            !isAuthenticated ? <Navigate to="/" replace /> : <InvoicePage />
          } />
          
          <Route path="/dashboard" element={
            <div className="container" style={{ paddingTop: '24px', paddingBottom: '40px' }}>
              {!isAuthenticated ? <Navigate to="/" replace /> :
              activeRole === 'buyer' ? <BuyerDashboard /> :
              activeRole === 'supplier' ? <SupplierDashboard /> :
              <AdminDashboard />}
            </div>
          } />

          <Route path="/profile" element={
            <div className="container" style={{ paddingTop: '24px', paddingBottom: '40px' }}>
              {!isAuthenticated ? <Navigate to="/" replace /> : <ProfilePage />}
            </div>
          } />
          
          <Route path="/account" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {showGlobalLayout && <Footer />}

      {showGlobalLayout && activeRole !== 'supplier' && <TexAIAssistant />}
      <CartDrawer />
      <AuthModal />

      {/* ── Floating AI FAB ── */}
      {showGlobalLayout && activeRole !== 'supplier' && !isAiOpen && !isCartOpen && (
        <div style={{ position: 'fixed', bottom: '28px', right: '28px', zIndex: 999, display: 'flex', alignItems: 'flex-end', gap: '14px' }}>
          
          {/* Tooltip */}
          {showTip && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-xl max-w-[210px] relative animate-[slideUp_0.4s_ease-out]">
              <button onClick={(e) => { e.stopPropagation(); setShowTip(false); }} className="absolute top-1.5 right-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-transparent border-none cursor-pointer p-1">
                <X size={12} />
              </button>
              <p className="text-[0.8rem] text-slate-800 dark:text-white font-bold leading-snug mb-1">
                Need help sourcing? 🤖
              </p>
              <p className="text-[0.72rem] text-slate-500 dark:text-slate-400 leading-snug">
                AI assistant powered by HuggingFace open-source models.
              </p>
              <div className="absolute -right-[7px] bottom-[18px] w-3.5 h-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-0 border-l-0 -rotate-45" />
            </div>
          )}

          {/* FAB */}
          <button
            onClick={() => setIsAiOpen(true)}
            style={{
              width: '60px', height: '60px', borderRadius: '50%',
              background: 'var(--gradient-brand)',
              color: '#FFF', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 24px rgba(37, 99, 235, 0.4)',
              transition: 'transform 0.3s var(--ease-spring), box-shadow 0.3s',
              flexShrink: 0, position: 'relative'
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(37, 99, 235, 0.5)'; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(37, 99, 235, 0.4)'; }}
          >
            {/* Pulsing ring */}
            <div style={{
              position: 'absolute', inset: '-4px', borderRadius: '50%',
              border: '2px solid rgba(37,99,235,0.3)',
              animation: 'pulseGlow 2.5s ease-in-out infinite'
            }} />
            <Bot size={26} />
          </button>
        </div>
      )}

      {/* Footer */}
      {showGlobalLayout && (
        <footer className="w-full text-slate-400" style={{
          borderTop: '1px solid #1E293B', background: '#0F172A',
          padding: '24px 0', marginTop: 'auto'
        }}>
          <div className="container" style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '12px', fontSize: '0.8rem', color: '#94A3B8'
          }}>
            <span>© 2026 Fabrica — B2B Textile Marketplace</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              Powered by
              <span style={{
                background: 'linear-gradient(135deg, #FFD21E, #FF9D00)', color: '#000',
                padding: '2px 8px', borderRadius: '4px', fontWeight: 700, fontSize: '0.68rem'
              }}>🤗 HuggingFace</span>
            </span>
          </div>
        </footer>
      )}
    </div>
  );
};

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    this.setState({ info });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', color: 'red', background: '#fff', minHeight: '100vh' }}>
          <h2>Something went wrong in the UI.</h2>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{this.state.error && this.state.error.toString()}</pre>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{this.state.info && this.state.info.componentStack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </ErrorBoundary>
  );
}
