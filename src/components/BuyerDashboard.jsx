import React from 'react';
import { useApp } from '../context/AppContext';
import { Package, CheckCircle, CircleDot, Truck } from 'lucide-react';

const steps = ['Pending', 'Accepted', 'Preparing', 'Ready for Dispatch', 'Completed'];

const statusStyle = (s) => {
  switch (s) {
    case 'Pending': return { bg: 'var(--amber-50)', color: 'var(--amber-600)', border: 'var(--amber-50)' };
    case 'Accepted': return { bg: 'var(--brand-50)', color: 'var(--brand-600)', border: 'var(--brand-50)' };
    case 'Preparing': return { bg: 'var(--brand-50)', color: 'var(--brand-600)', border: 'var(--brand-50)' };
    case 'Ready for Dispatch': return { bg: 'var(--emerald-50)', color: 'var(--emerald-600)', border: 'var(--emerald-50)' };
    case 'Completed': return { bg: 'var(--emerald-50)', color: 'var(--emerald-600)', border: 'var(--emerald-50)' };
    default: return { bg: 'var(--slate-50)', color: 'var(--slate-500)', border: 'var(--border)' };
  }
};

export const BuyerDashboard = () => {
  const { currentUser, orders } = useApp();
  const buyerOrders = orders.filter(o => (currentUser?.id && o.buyerId === currentUser.id) || (currentUser?.email && o.buyerEmail === currentUser.email));

  return (
    <div style={{ paddingBottom: '60px', animation: 'fadeUp 0.4s var(--ease-out)' }}>
      {/* Profile Header */}
      <div style={{
        background: 'var(--gradient-brand)', border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 'var(--radius-2xl)', padding: '36px 40px', marginBottom: '36px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px',
        boxShadow: '0 12px 32px rgba(37, 99, 235, 0.25)', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-20%', right: '10%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)', pointerEvents: 'none', animation: 'float 6s ease-in-out infinite' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', zIndex: 2 }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: 'var(--white)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--brand-600)', fontSize: '1.8rem', fontWeight: 900,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>{currentUser.name?.charAt(0) || 'U'}</div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFF' }}>{currentUser.name}</h2>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>Buyer • {currentUser.email}</p>
          </div>
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.1)', padding: '16px 24px', borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', position: 'relative', zIndex: 2
        }}>
          <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', fontWeight: 600 }}>Total Purchase Orders</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#FFF' }}>{buyerOrders.length}</div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--slate-900)' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--brand-100)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Package size={18} color="var(--brand-600)" />
        </div>
        Purchase Order History
      </h2>

      {buyerOrders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', background: 'var(--white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', color: 'var(--slate-400)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--slate-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Package size={32} color="var(--slate-300)" />
          </div>
          <p style={{ fontWeight: 700, color: 'var(--slate-600)', fontSize: '1.1rem' }}>No orders placed yet</p>
          <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>Explore the catalog to start sourcing hardware.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {buyerOrders.map((order, oIdx) => {
            const ci = steps.indexOf(order.status);
            const ss = statusStyle(order.status);
            const displayId = order.id.startsWith('PO-') ? order.id : 'PO-' + order.id.slice(-8).toUpperCase();
            const itemsText = order.items?.map(i => `${i.quantity}× ${i.title}`).join(', ') || 'B2B Hardware Order';
            
            return (
              <div key={order.id} className="card" style={{ padding: '28px', animation: `fadeUp 0.4s var(--ease-out) ${oIdx * 0.1}s both` }}>
                {/* Order Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
                  <div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--slate-900)', letterSpacing: '0.02em' }}>{displayId}</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--slate-700)', marginTop: '4px' }}>{itemsText}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--slate-400)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Truck size={14} /> Supplier: {order.supplierName} • {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--slate-900)' }}>₹{order.totalAmount?.toLocaleString('en-IN')}</div>
                    <span className="tag" style={{ background: ss.bg, color: ss.color, marginTop: '6px', fontSize: '0.75rem', padding: '4px 12px' }}>{order.status}</span>
                  </div>
                </div>

                {/* Progress Tracker */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '28px', padding: '24px 20px', background: 'var(--slate-50)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                  {steps.map((step, i) => (
                    <React.Fragment key={step}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, position: 'relative' }}>
                        <div style={{
                          width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: i <= ci ? 'var(--brand-600)' : 'var(--white)',
                          color: i <= ci ? '#FFF' : 'var(--slate-400)',
                          border: i <= ci ? 'none' : '2px solid var(--border)',
                          fontSize: '0.8rem', fontWeight: 800, marginBottom: '10px',
                          boxShadow: i === ci ? '0 0 0 4px rgba(37,99,235,0.15)' : 'none',
                          transition: 'all 0.3s'
                        }}>{i <= ci ? <CheckCircle size={16} /> : i + 1}</div>
                        <span style={{ fontSize: '0.7rem', fontWeight: i <= ci ? 700 : 500, color: i <= ci ? 'var(--slate-900)' : 'var(--slate-400)', textAlign: 'center' }}>{step}</span>
                      </div>
                      {i < steps.length - 1 && (
                        <div style={{ flex: 0.8, height: '3px', background: 'var(--border)', borderRadius: '2px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}>
                           <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: 'var(--brand-600)', width: i < ci ? '100%' : '0%', transition: 'width 0.5s var(--ease-out)' }} />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Order Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {order.items?.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
                      <div style={{ width: '40px', height: '40px', background: 'var(--slate-50)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
                        {item.images?.[0] ? <img src={item.images[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '4px' }} /> : <CircleDot size={16} color="var(--slate-300)" />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, color: 'var(--slate-900)' }}>{item.title} <span style={{ color: 'var(--slate-400)', fontWeight: 500 }}>({item.color})</span></div>
                      </div>
                      <div style={{ color: 'var(--slate-500)' }}>
                        {item.quantity} × ₹{item.unitPrice?.toLocaleString('en-IN')} = <strong style={{ color: 'var(--slate-900)', fontSize: '0.95rem' }}>₹{(item.quantity * item.unitPrice)?.toLocaleString('en-IN')}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
