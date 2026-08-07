import React from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { X, LogOut, UserCheck, ShieldCheck, Store, User, Sparkles } from 'lucide-react';

export const AuthModal = () => {
  const { isAuthOpen, setIsAuthOpen, currentUser, login, logout, setCurrentView } = useApp();
  const navigate = useNavigate();
  if (!isAuthOpen) return null;

  const demoAccounts = [
    {
      label: 'Buyer Profile', sub: 'Urban Styles Boutique', role: 'buyer', icon: User,
      user: { id: 'buyer_retailhub', name: 'Alex Chen', email: 'buyer@retailhub.com', role: 'buyer', businessName: 'Urban Styles Boutique', businessType: 'Clothing Retail Chain' }
    },
    {
      label: 'Supplier Profile', sub: 'Global Textiles Ltd', role: 'supplier', icon: Store,
      user: { id: 'sup_globaltex', name: 'Priya Sharma', email: 'supplier@globaltex.com', role: 'supplier', businessName: 'Global Textiles Ltd', businessType: 'Premium Fabric Manufacturer' }
    },
    {
      label: 'Admin Console', sub: 'Platform Operations', role: 'admin', icon: ShieldCheck,
      user: { id: 'admin_sys', name: 'System Admin', email: 'admin@Fabrica.com', role: 'admin', businessName: 'Fabrica Platform' }
    }
  ];

  const handleSwitchAccount = async (demoUser) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: demoUser.email, 
          password: demoUser.email === 'admin@Fabrica.com' ? 'adminpassword' : 'password123' 
        })
      });
      if (res.ok) {
        const data = await res.json();
        login(data.user, data.token);
        setCurrentView('home');
        setIsAuthOpen(false);
      } else {
        console.error('Demo login failed');
      }
    } catch(e) {
      console.error(e);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => setIsAuthOpen(false)} style={{ animation: 'fadeIn 0.2s' }}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '440px', padding: 0, overflow: 'hidden' }}>
        
        {/* Header (Gradient based on role) */}
        <div style={{
          background: currentUser?.role === 'admin' ? 'var(--gradient-amber)' : (currentUser?.role === 'supplier' ? 'var(--slate-900)' : 'var(--gradient-brand)'),
          padding: '24px', position: 'relative'
        }}>
          {currentUser?.role === 'supplier' && <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />}
          
          <button onClick={() => setIsAuthOpen(false)} className="btn-icon" style={{ position: 'absolute', top: '16px', right: '16px', color: '#FFF', background: 'rgba(255,255,255,0.1)', border: 'none' }}>
            <X size={16} />
          </button>
          
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFF', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Account Manager <Sparkles size={14} color="rgba(255,255,255,0.6)" />
          </h2>
        </div>

        <div style={{ padding: '24px' }}>
          {/* Current User */}
          {currentUser && (
            <div style={{ padding: '20px', background: 'var(--slate-50)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '50%',
                  background: 'var(--white)', color: 'var(--slate-900)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: '1.4rem', border: '2px solid var(--border)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {currentUser.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--slate-500)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>
                    Welcome back,
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--slate-900)', fontSize: '1.05rem' }}>
                    {currentUser.role === 'supplier' && currentUser.businessName ? currentUser.businessName : currentUser.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--slate-500)', marginBottom: '4px' }}>{currentUser.email}</div>
                  <span className={`tag ${currentUser.role === 'admin' ? 'tag-amber' : (currentUser.role === 'supplier' ? 'tag-slate' : 'tag-brand')}`} style={{ fontSize: '0.65rem', padding: '2px 8px' }}>
                    {currentUser.role} Account
                  </span>
                </div>
              </div>

              <button onClick={() => { logout(); setIsAuthOpen(false); }} className="btn btn-secondary" style={{ width: '100%', color: 'var(--rose-600)', background: 'var(--white)', borderColor: 'var(--border)' }}>
                <LogOut size={14} /> Secure Sign Out
              </button>
            </div>
          )}

          {/* Account Switcher */}
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--slate-400)', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>
            Switch Persona Profile (Demo)
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {demoAccounts.map(demo => (
              <button
                key={demo.user.id}
                onClick={() => handleSwitchAccount(demo.user)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '14px', padding: '14px',
                  borderRadius: 'var(--radius-md)', border: `1.5px solid ${currentUser?.email === demo.user.email ? 'var(--brand-500)' : 'var(--border)'}`,
                  background: currentUser?.email === demo.user.email ? 'var(--brand-50)' : 'var(--white)',
                  cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                  boxShadow: currentUser?.email === demo.user.email ? '0 2px 8px rgba(37,99,235,0.1)' : 'none'
                }}
                onMouseOver={e => { if (currentUser?.email !== demo.user.email) { e.currentTarget.style.borderColor = 'var(--slate-300)'; e.currentTarget.style.background = 'var(--slate-50)'; } }}
                onMouseOut={e => { if (currentUser?.email !== demo.user.email) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--white)'; } }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: currentUser?.email === demo.user.email ? 'var(--gradient-brand)' : 'var(--slate-100)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: currentUser?.email === demo.user.email ? '#FFF' : 'var(--slate-500)'
                }}>
                  <demo.icon size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: currentUser?.email === demo.user.email ? 'var(--brand-700)' : 'var(--slate-900)' }}>{demo.label}</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>{demo.sub}</div>
                </div>
                {currentUser?.email === demo.user.email && <div style={{ background: 'var(--white)', borderRadius: '50%', padding: '2px' }}><UserCheck size={16} color="var(--brand-600)" /></div>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
