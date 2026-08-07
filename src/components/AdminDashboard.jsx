import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck, Users, Activity, ShoppingCart, Box, Search,
  Trash2, TrendingUp, Package, UserCheck, UserX, RefreshCw,
  ChevronDown, Circle, BarChart2, Globe, Calendar
} from 'lucide-react';

const Badge = ({ color, children }) => {
  const map = {
    green:  { bg: '#ECFDF5', text: '#059669', border: '#A7F3D0' },
    amber:  { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
    brand:  { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' },
    slate:  { bg: '#F8FAFC', text: '#475569', border: '#E2E8F0' },
    violet: { bg: '#F5F3FF', text: '#7C3AED', border: '#DDD6FE' },
    red:    { bg: '#FEF2F2', text: '#DC2626', border: '#FECACA' },
  };
  const c = map[color] || map.slate;
  return (
    <span style={{
      display: 'inline-block', padding: '2px 10px', borderRadius: '20px',
      fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em',
      background: c.bg, color: c.text, border: `1px solid ${c.border}`
    }}>{children}</span>
  );
};

const StatBar = ({ label, value, max, color }) => (
  <div style={{ marginBottom: '10px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
      <span style={{ color: 'var(--slate-700)', fontWeight: 600 }}>{label}</span>
      <span style={{ color: 'var(--slate-500)' }}>{value}</span>
    </div>
    <div style={{ height: '6px', background: 'var(--slate-100)', borderRadius: '3px', overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${Math.min((value / max) * 100, 100)}%`, background: color, borderRadius: '3px', transition: 'width 0.6s ease' }} />
    </div>
  </div>
);

export const AdminDashboard = () => {
  const { currentUser, orders, products, users, deleteUser, refreshData } = useApp();
  const [tab, setTab] = useState('overview');
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);

  // ── Live Metrics ────────────────────────────────────────────────────
  const totalGMV     = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);
  const suppliers    = users.filter(u => u.role === 'supplier');
  const buyers       = users.filter(u => u.role === 'buyer');
  const admins       = users.filter(u => u.role === 'admin');
  const pendingOrders    = orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;
  const completedOrders  = orders.filter(o => o.status === 'Completed' || o.status === 'Delivered').length;
  const cancelledOrders  = orders.filter(o => o.status === 'Cancelled').length;

  // Category breakdown
  const catMap = {};
  products.forEach(p => { catMap[p.category] = (catMap[p.category] || 0) + 1; });
  const topCats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);

  // Revenue by status
  const revenueCompleted = orders.filter(o => o.status === 'Completed' || o.status === 'Delivered').reduce((s, o) => s + (o.totalAmount || 0), 0);

  // Search filter helpers
  const filteredUsers    = users.filter(u =>
    !search || u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.businessName?.toLowerCase().includes(search.toLowerCase())
  );
  const filteredOrders   = orders.filter(o =>
    !search || o.id?.toLowerCase().includes(search.toLowerCase()) ||
    o.buyerName?.toLowerCase().includes(search.toLowerCase()) ||
    o.supplierName?.toLowerCase().includes(search.toLowerCase())
  );
  const filteredProducts = products.filter(p =>
    !search || p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase()) ||
    p.brand?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this user? This cannot be undone.')) return;
    setDeleting(id);
    await deleteUser(id);
    setDeleting(null);
  };

  const TABS = [
    { id: 'overview',  label: 'Overview',  icon: Activity },
    { id: 'users',     label: `Users (${users.length})`,    icon: Users },
    { id: 'orders',    label: `Orders (${orders.length})`,  icon: ShoppingCart },
    { id: 'products',  label: `Products (${products.length})`, icon: Box },
  ];

  return (
    <div style={{ paddingBottom: '80px', animation: 'fadeUp 0.4s var(--ease-out)' }}>

      {/* ── Admin Header ─────────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius-2xl)',
        padding: '36px 40px', marginBottom: '28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '20px', boxShadow: 'var(--shadow-xl)', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-20%', left: '-5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', zIndex: 2 }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(245,158,11,0.35)' }}>
            <ShieldCheck size={32} color="#FFF" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.7rem', fontWeight: 800, color: '#FFF', marginBottom: '4px' }}>Admin Console</h2>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
              Platform management & live operations · <span style={{ color: '#F59E0B' }}>{currentUser?.email}</span>
            </p>
          </div>
        </div>
        <button
          onClick={() => refreshData()}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#FFF', padding: '10px 20px', borderRadius: '10px', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', position: 'relative', zIndex: 2 }}
          onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
          onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
        >
          <RefreshCw size={16} /> Refresh Data
        </button>
      </div>

      {/* ── KPI Cards ─────────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '28px' }}>
        {[
          { icon: TrendingUp, title: 'Total GMV', val: `₹${totalGMV.toLocaleString('en-IN')}`, sub: `₹${revenueCompleted.toLocaleString('en-IN')} confirmed`, color: '#F59E0B', bg: '#FFFBEB' },
          { icon: ShoppingCart, title: 'Total Orders', val: orders.length, sub: `${pendingOrders} pending · ${completedOrders} done`, color: '#2563EB', bg: '#EFF6FF' },
          { icon: Box, title: 'Active SKUs', val: products.length, sub: `${topCats.length} categories`, color: '#7C3AED', bg: '#F5F3FF' },
          { icon: Users, title: 'Registered Users', val: users.length, sub: `${suppliers.length} suppliers · ${buyers.length} buyers`, color: '#059669', bg: '#ECFDF5' },
        ].map((k, i) => (
          <div key={i} className="card" style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', borderTop: `4px solid ${k.color}` }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <k.icon size={22} color={k.color} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{k.title}</div>
              <div style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '4px', lineHeight: 1 }}>{k.val}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--slate-400)' }}>{k.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Main Panel ─────────────────────────────────────────────────── */}
      <div className="card">
        {/* Tab Bar */}
        <div style={{ display: 'flex', padding: '16px 24px', borderBottom: '1px solid var(--border)', background: 'var(--slate-50)', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => { setTab(t.id); setSearch(''); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px', padding: '8px 16px',
                  borderRadius: 'var(--radius-md)', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer',
                  background: tab === t.id ? '#FFF' : 'transparent',
                  color: tab === t.id ? 'var(--slate-900)' : 'var(--slate-500)',
                  border: `1px solid ${tab === t.id ? 'var(--border)' : 'transparent'}`,
                  boxShadow: tab === t.id ? 'var(--shadow-sm)' : 'none', transition: 'all 0.2s'
                }}
              >
                <t.icon size={15} /> {t.label}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-400)' }} />
            <input type="text" placeholder="Search…" value={search} onChange={e => setSearch(e.target.value)}
              className="input-field" style={{ paddingLeft: '34px', height: '36px', fontSize: '0.82rem', width: '220px' }} />
          </div>
        </div>

        <div style={{ padding: '28px' }}>

          {/* ── OVERVIEW TAB ── */}
          {tab === 'overview' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>

              {/* Order Status Breakdown */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BarChart2 size={18} color="var(--brand-500)" /> Order Status Breakdown
                </h3>
                <StatBar label="Completed / Delivered" value={completedOrders} max={Math.max(orders.length, 1)} color="#059669" />
                <StatBar label="Pending / Processing"  value={pendingOrders}   max={Math.max(orders.length, 1)} color="#D97706" />
                <StatBar label="Cancelled"             value={cancelledOrders} max={Math.max(orders.length, 1)} color="#DC2626" />
                <div style={{ marginTop: '20px', padding: '16px', background: 'var(--slate-50)', borderRadius: '10px', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)', marginBottom: '4px' }}>CONFIRMED REVENUE</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669' }}>₹{revenueCompleted.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--slate-400)', marginTop: '2px' }}>From {completedOrders} completed orders</div>
                </div>
              </div>

              {/* User Breakdown */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={18} color="#7C3AED" /> User Account Breakdown
                </h3>
                <StatBar label="Suppliers / Vendors" value={suppliers.length} max={Math.max(users.length, 1)} color="#2563EB" />
                <StatBar label="Buyers / Brands"     value={buyers.length}   max={Math.max(users.length, 1)} color="#059669" />
                <StatBar label="Admin Accounts"      value={admins.length}   max={Math.max(users.length, 1)} color="#F59E0B" />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '20px' }}>
                  {[
                    { label: 'Suppliers', val: suppliers.length, color: '#2563EB', bg: '#EFF6FF' },
                    { label: 'Buyers',    val: buyers.length,    color: '#059669', bg: '#ECFDF5' },
                    { label: 'Admins',    val: admins.length,    color: '#F59E0B', bg: '#FFFBEB' },
                  ].map(x => (
                    <div key={x.label} style={{ textAlign: 'center', padding: '14px', background: x.bg, borderRadius: '10px', border: `1px solid ${x.bg}` }}>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: x.color }}>{x.val}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--slate-500)', fontWeight: 600, marginTop: '2px' }}>{x.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Category Breakdown */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Package size={18} color="#F59E0B" /> Product Categories
                </h3>
                {topCats.map(([cat, count]) => (
                  <StatBar key={cat} label={cat} value={count} max={Math.max(...topCats.map(c => c[1]), 1)} color="#7C3AED" />
                ))}
              </div>

              {/* Recent Orders */}
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={18} color="#059669" /> Recent Orders
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {orders.slice(0, 5).map(o => (
                    <div key={o.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--slate-50)', borderRadius: '10px', border: '1px solid var(--border)' }}>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--slate-900)' }}>{o.buyerName}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--slate-400)' }}>→ {o.supplierName}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--slate-900)' }}>₹{(o.totalAmount||0).toLocaleString('en-IN')}</div>
                        <Badge color={o.status === 'Completed' ? 'green' : o.status === 'Cancelled' ? 'red' : 'amber'}>{o.status}</Badge>
                      </div>
                    </div>
                  ))}
                  {orders.length === 0 && <p style={{ color: 'var(--slate-400)', fontSize: '0.9rem' }}>No orders yet.</p>}
                </div>
              </div>
            </div>
          )}

          {/* ── USERS TAB ── */}
          {tab === 'users' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--slate-900)' }}>
                  User Directory — <span style={{ color: 'var(--slate-400)', fontWeight: 500 }}>{filteredUsers.length} accounts</span>
                </h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Badge color="brand">{suppliers.length} Suppliers</Badge>
                  <Badge color="green">{buyers.length} Buyers</Badge>
                  <Badge color="amber">{admins.length} Admins</Badge>
                </div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
                  <thead>
                    <tr style={{ background: 'var(--slate-50)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--slate-500)' }}>
                      {['User', 'Role', 'Business', 'Joined', 'Actions'].map(h => (
                        <th key={h} style={{ padding: '12px 16px', fontWeight: 700, borderBottom: '1px solid var(--border)' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map(u => (
                      <tr key={u.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                        onMouseOver={e => e.currentTarget.style.background = 'var(--slate-50)'}
                        onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--brand-400), var(--brand-600))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#FFF', fontSize: '0.9rem', flexShrink: 0 }}>
                              {u.name?.charAt(0)?.toUpperCase() || '?'}
                            </div>
                            <div>
                              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--slate-900)' }}>{u.name}</div>
                              <div style={{ fontSize: '0.74rem', color: 'var(--slate-400)' }}>{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <Badge color={u.role === 'admin' ? 'amber' : u.role === 'supplier' ? 'brand' : 'green'}>{u.role}</Badge>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-800)' }}>{u.businessName || '—'}</div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--slate-400)' }}>{u.address || u.businessType || '—'}</div>
                        </td>
                        <td style={{ padding: '14px 16px', fontSize: '0.78rem', color: 'var(--slate-500)' }}>
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <button
                            onClick={() => handleDelete(u.id)}
                            disabled={deleting === u.id || u.id === currentUser?.id}
                            style={{
                              display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px',
                              borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer',
                              background: 'transparent', border: '1px solid var(--border)',
                              color: u.id === currentUser?.id ? 'var(--slate-300)' : '#DC2626',
                              opacity: deleting === u.id ? 0.5 : 1, transition: 'all 0.2s'
                            }}
                          >
                            <Trash2 size={13} /> {deleting === u.id ? 'Removing…' : 'Remove'}
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredUsers.length === 0 && (
                      <tr><td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: 'var(--slate-400)' }}>No users found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── ORDERS TAB ── */}
          {tab === 'orders' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '16px' }}>
                All Orders — <span style={{ color: 'var(--slate-400)', fontWeight: 500 }}>{filteredOrders.length} records</span>
              </h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                  <thead>
                    <tr style={{ background: 'var(--slate-50)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--slate-500)' }}>
                      {['Order ID', 'Buyer → Supplier', 'Items', 'Amount', 'Date', 'Status'].map(h => (
                        <th key={h} style={{ padding: '12px 16px', fontWeight: 700, borderBottom: '1px solid var(--border)' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map(o => (
                      <tr key={o.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                        onMouseOver={e => e.currentTarget.style.background = 'var(--slate-50)'}
                        onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '14px 16px', fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-700)' }}>{o.id?.slice(0, 12)}…</td>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-900)' }}>{o.buyerName}</div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--slate-400)' }}>→ {o.supplierName}</div>
                        </td>
                        <td style={{ padding: '14px 16px', fontSize: '0.82rem', color: 'var(--slate-600)' }}>{o.items?.length || 0} item(s)</td>
                        <td style={{ padding: '14px 16px', fontWeight: 800, fontSize: '0.92rem', color: 'var(--slate-900)' }}>₹{(o.totalAmount||0).toLocaleString('en-IN')}</td>
                        <td style={{ padding: '14px 16px', fontSize: '0.78rem', color: 'var(--slate-500)' }}>
                          {o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <Badge color={
                            o.status === 'Completed' || o.status === 'Delivered' ? 'green' :
                            o.status === 'Cancelled' ? 'red' :
                            o.status === 'Pending' ? 'amber' : 'brand'
                          }>{o.status}</Badge>
                        </td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && (
                      <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: 'var(--slate-400)' }}>No orders found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── PRODUCTS TAB ── */}
          {tab === 'products' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--slate-900)', marginBottom: '16px' }}>
                Product Catalogue — <span style={{ color: 'var(--slate-400)', fontWeight: 500 }}>{filteredProducts.length} SKUs</span>
              </h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '750px' }}>
                  <thead>
                    <tr style={{ background: 'var(--slate-50)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--slate-500)' }}>
                      {['Product', 'Category', 'Supplier', 'Price', 'Stock', 'Rating'].map(h => (
                        <th key={h} style={{ padding: '12px 16px', fontWeight: 700, borderBottom: '1px solid var(--border)' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(p => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                        onMouseOver={e => e.currentTarget.style.background = 'var(--slate-50)'}
                        onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src={p.images?.[0]} alt={p.title} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover', background: 'var(--slate-100)' }} />
                            <div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--slate-900)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title}</div>
                              <div style={{ fontSize: '0.72rem', color: 'var(--slate-400)' }}>{p.brand}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '14px 16px' }}><Badge color="violet">{p.category}</Badge></td>
                        <td style={{ padding: '14px 16px', fontSize: '0.82rem', color: 'var(--slate-600)' }}>{p.supplierName}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--slate-900)' }}>₹{p.price}</div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--slate-400)' }}>Bulk: ₹{p.bulkPrice}</div>
                        </td>
                        <td style={{ padding: '14px 16px', fontSize: '0.82rem' }}>
                          <span style={{ color: p.stock > 100 ? '#059669' : '#D97706', fontWeight: 700 }}>{p.stock?.toLocaleString()} {p.unit}</span>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <span style={{ color: '#F59E0B', fontSize: '0.9rem' }}>★</span>
                            <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{p.rating}</span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--slate-400)' }}>({p.reviews})</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredProducts.length === 0 && (
                      <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: 'var(--slate-400)' }}>No products found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
