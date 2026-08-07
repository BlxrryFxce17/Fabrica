import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Store, Package, DollarSign, Clock, Plus, Edit2, Trash2, X, 
  ShieldCheck, Image as ImageIcon, Tag, Wrench, 
  Truck, ArrowLeft, BarChart3, TrendingUp, CheckCircle, Mail, FileText, Eye
} from 'lucide-react';

const categorySpecConfigs = {
  Fabrics: [
    { key: 'spec1', label: 'Material/Blend', placeholder: 'e.g. 100% Organic Cotton' },
    { key: 'spec2', label: 'GSM/Weight', placeholder: 'e.g. 180 GSM / 14oz' },
    { key: 'spec3', label: 'Weave Type', placeholder: 'e.g. Percale / Twill' },
    { key: 'spec4', label: 'Care Instructions', placeholder: 'e.g. Machine wash cold' }
  ],
  Yarns: [
    { key: 'spec1', label: 'Material/Blend', placeholder: 'e.g. 100% Mulberry Silk' },
    { key: 'spec2', label: 'Weight/Denier', placeholder: 'e.g. 20/22 Denier' },
    { key: 'spec3', label: 'Type/Spin', placeholder: 'e.g. Raw Spun' },
    { key: 'spec4', label: 'Origin', placeholder: 'e.g. India / China' }
  ],
  "Men's Wear": [
    { key: 'spec1', label: 'Material/Blend', placeholder: 'e.g. 95% Cotton, 5% Spandex' },
    { key: 'spec2', label: 'GSM/Weight', placeholder: 'e.g. 210 GSM' },
    { key: 'spec3', label: 'Fit/Style', placeholder: 'e.g. Regular Fit' },
    { key: 'spec4', label: 'Care Instructions', placeholder: 'e.g. Tumble dry low' }
  ],
  "Women's Wear": [
    { key: 'spec1', label: 'Material/Blend', placeholder: 'e.g. 100% Rayon' },
    { key: 'spec2', label: 'GSM/Weight', placeholder: 'e.g. 120 GSM' },
    { key: 'spec3', label: 'Fit/Style', placeholder: 'e.g. Relaxed Fit' },
    { key: 'spec4', label: 'Care Instructions', placeholder: 'e.g. Dry clean only' }
  ],
  Uniforms: [
    { key: 'spec1', label: 'Material/Blend', placeholder: 'e.g. 65% Polyester, 35% Viscose' },
    { key: 'spec2', label: 'Lining', placeholder: 'e.g. 100% Polyester' },
    { key: 'spec3', label: 'Fit/Style', placeholder: 'e.g. Slim Fit / Corporate' },
    { key: 'spec4', label: 'Care Instructions', placeholder: 'e.g. Dry clean' }
  ],
  Accessories: [
    { key: 'spec1', label: 'Material/Blend', placeholder: 'e.g. 100% Leather / Silk' },
    { key: 'spec2', label: 'Dimensions', placeholder: 'e.g. 120cm x 5cm' },
    { key: 'spec3', label: 'Type', placeholder: 'e.g. Tie / Belt' },
    { key: 'spec4', label: 'Care Instructions', placeholder: 'e.g. Spot clean' }
  ]
};

export const SupplierDashboard = () => {
  const { currentUser, products, orders, saveProduct, deleteProduct, updateOrderStatus } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview'); // overview, products, orders, add-product, edit-product
  const [editing, setEditing] = useState(null);
  const [invoiceStatus, setInvoiceStatus] = useState({});

  const sendInvoice = (orderId) => {
    setInvoiceStatus(prev => ({ ...prev, [orderId]: 'sending' }));
    setTimeout(() => {
      setInvoiceStatus(prev => ({ ...prev, [orderId]: 'sent' }));
    }, 1500);
  };

  // Stats computation
  const myProducts = products.filter(p => p.supplierId === currentUser?.id || (currentUser?.email && p.supplierEmail === currentUser.email));
  const myOrders = orders.filter(o => o.supplierId === currentUser?.id || (currentUser?.email && o.supplierEmail === currentUser.email));
  const pendingCount = myOrders.filter(o => o.status !== 'Completed').length;
  const revenue = myOrders.reduce((s, o) => s + (o.totalAmount || 0), 0);
  const salesCount = myOrders.filter(o => o.status === 'Completed').length;

  // Form State
  const initialForm = {
    title: '', subtitle: '', category: 'Fabrics', brand: '', price: 100, bulkPrice: 80, moq: 50, stock: 500,
    description: '', image: '', warranty: 'Standard Terms', colors: 'Natural, Dyed',
    spec1: '', spec2: '', spec3: '', spec4: ''
  };
  const [form, setForm] = useState(initialForm);

  const openAdd = () => { setEditing(null); setForm(initialForm); setTab('add-product'); };
  const openEdit = (p) => {
    setEditing(p);
    const existingSpecs = p.specs ? Object.values(p.specs) : [];
    setForm({
      title: p.title || '', subtitle: p.subtitle || '', category: p.category || 'Fabrics', brand: p.brand || '',
      price: p.price || 0, bulkPrice: p.bulkPrice || p.price || 0, moq: p.moq || 1, stock: p.stock || 0,
      description: p.description || '', image: p.images?.[0] || '', warranty: p.warranty || 'Standard Terms',
      colors: Array.isArray(p.colors) ? p.colors.join(', ') : (p.colors || ''),
      spec1: existingSpecs[0] || '', spec2: existingSpecs[1] || '', spec3: existingSpecs[2] || '', spec4: existingSpecs[3] || ''
    });
    setTab('edit-product');
  };

  const submitProduct = async (e) => {
    e.preventDefault();
    const currentCatFields = categorySpecConfigs[form.category] || categorySpecConfigs.Fabrics;
    const specs = {};
    if (form.spec1) specs[currentCatFields[0].label.split('/')[0].trim().toLowerCase()] = form.spec1;
    if (form.spec2) specs[currentCatFields[1].label.split('/')[0].trim().toLowerCase()] = form.spec2;
    if (form.spec3) specs[currentCatFields[2].label.split('/')[0].trim().toLowerCase()] = form.spec3;
    if (form.spec4) specs[currentCatFields[3].label.split('/')[0].trim().toLowerCase()] = form.spec4;

    const colorsArr = form.colors ? form.colors.split(',').map(c => c.trim()).filter(Boolean) : [];

    const payload = {
      ...(editing ? { id: editing.id } : {}),
      title: form.title, subtitle: form.subtitle, category: form.category, brand: form.brand || currentUser?.businessName,
      supplierId: currentUser.id, supplierName: currentUser.businessName || 'Verified Supplier',
      price: Number(form.price) || 0, bulkPrice: Number(form.bulkPrice) || Number(form.price) || 0,
      moq: Math.max(1, Number(form.moq) || 1), stock: Math.max(0, Number(form.stock) || 0),
      description: form.description, images: [form.image || 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?auto=format&fit=crop&w=600&q=80'],
      colors: colorsArr, specs, unit: form.category === 'Fabrics' ? 'meters' : 'pieces', warranty: form.warranty,
      rating: editing?.rating || 4.5, reviews: editing?.reviews || 0,
      inStock: (Number(form.stock) || 0) > 0, featured: editing?.featured || false, isNew: !editing
    };

    if (await saveProduct(payload)) { 
      setTab('products'); 
      setEditing(null); 
    }
  };

  const activeSpecFields = categorySpecConfigs[form.category] || categorySpecConfigs.Fabrics;

  // Render Full Screen Add/Edit View
  if (tab === 'add-product' || tab === 'edit-product') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 animate-fade-in pb-12">
        {/* Top Header */}
        <div className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-8 py-5 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setTab('products')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {editing ? 'Edit Product' : 'Add New Product'}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {editing ? 'Update listing details and inventory.' : 'Create a new listing in the marketplace.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setTab('products')} className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Cancel
            </button>
            <button onClick={submitProduct} className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 shadow-md shadow-emerald-500/20 transition-all flex items-center gap-2">
              <CheckCircle size={18} />
              {editing ? 'Save Changes' : 'Publish Product'}
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="max-w-5xl mx-auto mt-8 px-6">
          <form className="space-y-8">
            {/* Section 1: Basic Info */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 flex items-center gap-2">
                <Package className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg">Basic Information</h3>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Product Title</label>
                  <input type="text" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="e.g. Premium Silk Blend Fabric" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Category</label>
                  <select value={form.category} onChange={e=>setForm({...form, category: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
                    {Object.keys(categorySpecConfigs).map(cat => <option key={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Brand / Manufacturer</label>
                  <input type="text" value={form.brand} onChange={e=>setForm({...form, brand: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="e.g. Humanity Founders" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Subtitle / Tagline</label>
                  <input type="text" value={form.subtitle} onChange={e=>setForm({...form, subtitle: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Short description for cards..." />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Full Description</label>
                  <textarea rows={4} value={form.description} onChange={e=>setForm({...form, description: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Detailed product overview..." />
                </div>
              </div>
            </div>

            {/* Section 2: Pricing & Inventory */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg">Pricing & Inventory</h3>
              </div>
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Retail Price (₹)</label>
                  <input type="number" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Wholesale Price (₹)</label>
                  <input type="number" value={form.bulkPrice} onChange={e=>setForm({...form, bulkPrice: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">MOQ</label>
                  <input type="number" value={form.moq} onChange={e=>setForm({...form, moq: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Stock Available</label>
                  <input type="number" value={form.stock} onChange={e=>setForm({...form, stock: e.target.value})} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                </div>
              </div>
            </div>

            {/* Section 3: Specs & Media */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg">Category Specs</h3>
                </div>
                <div className="p-6 space-y-5 flex-1">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">{activeSpecFields[0].label}</label>
                    <input type="text" value={form.spec1} onChange={e=>setForm({...form, spec1: e.target.value})} placeholder={activeSpecFields[0].placeholder} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">{activeSpecFields[1].label}</label>
                    <input type="text" value={form.spec2} onChange={e=>setForm({...form, spec2: e.target.value})} placeholder={activeSpecFields[1].placeholder} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">{activeSpecFields[2].label}</label>
                    <input type="text" value={form.spec3} onChange={e=>setForm({...form, spec3: e.target.value})} placeholder={activeSpecFields[2].placeholder} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">{activeSpecFields[3].label}</label>
                    <input type="text" value={form.spec4} onChange={e=>setForm({...form, spec4: e.target.value})} placeholder={activeSpecFields[3].placeholder} className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg">Media & Options</h3>
                </div>
                <div className="p-6 space-y-5 flex-1 flex flex-col">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Image URL or Upload</label>
                    <div className="flex gap-2">
                      <input type="url" value={form.image} onChange={e=>setForm({...form, image: e.target.value})} placeholder="https://..." className="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      <label className="cursor-pointer bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-lg font-semibold transition-colors flex items-center gap-2 whitespace-nowrap">
                        Browse...
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (ev) => setForm({...form, image: ev.target.result});
                            reader.readAsDataURL(file);
                          }
                        }} />
                      </label>
                    </div>
                  </div>
                  <div className="w-full flex-1 min-h-[160px] bg-slate-100 dark:bg-slate-900 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center overflow-hidden">
                    {form.image ? <img src={form.image} alt="Preview" className="w-full h-full object-contain p-2" /> : <div className="text-slate-400 flex flex-col items-center"><ImageIcon className="w-8 h-8 mb-2 opacity-50" /><span>Image Preview</span></div>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Available Colors (comma separated)</label>
                    <input type="text" value={form.colors} onChange={e=>setForm({...form, colors: e.target.value})} placeholder="Red, Blue, Green" className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-120px)] bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 animate-fade-in">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-72 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Store size={24} />
            </div>
            <div className="overflow-hidden">
              <h2 className="font-bold text-slate-900 dark:text-white truncate text-lg leading-tight">{currentUser.businessName || 'Supplier'}</h2>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 mt-0.5"><ShieldCheck size={12}/> Verified Mill</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {[
            { id: 'overview', icon: BarChart3, label: 'Dashboard Overview' },
            { id: 'products', icon: Package, label: 'My Products', count: myProducts.length },
            ...(pendingCount > 0 ? [{ id: 'pending-orders', icon: Truck, label: 'Pending Orders', count: pendingCount }] : []),
            { id: 'completed-orders', icon: CheckCircle, label: 'Completed Orders', count: salesCount > 0 ? salesCount : null }
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-bold transition-all ${tab === item.id ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-emerald-800/50' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white border border-transparent'}`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={tab === item.id ? "text-emerald-600 dark:text-emerald-400" : "opacity-70"} />
                {item.label}
              </div>
              {item.count !== null && item.count !== undefined && (
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${item.id === 'pending-orders' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 max-w-full overflow-hidden relative">
        
        {/* Topbar inside dashboard */}
        <div className="h-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between shrink-0 sticky top-0 z-10">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white capitalize">
            {tab === 'overview' ? 'Dashboard Overview' : tab === 'products' ? 'Product Catalog' : tab === 'completed-orders' ? 'Completed Orders' : 'Pending Orders'}
          </h2>
          {tab === 'products' && (
            <button onClick={openAdd} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-sm shadow-emerald-500/20">
              <Plus size={18} /> Add New Product
            </button>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          
          {tab === 'overview' && (
            <div className="space-y-8 animate-fade-up">
              {/* KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: DollarSign, title: 'Total Revenue', val: `₹${revenue.toLocaleString('en-IN')}`, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
                  { icon: Package, title: 'Active Products', val: myProducts.length, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' },
                  { icon: Clock, title: 'Pending Orders', val: pendingCount, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30' },
                  { icon: TrendingUp, title: 'Total Sales', val: salesCount, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/30' }
                ].map((k, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${k.bg}`}>
                      <k.icon className={`w-7 h-7 ${k.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">{k.title}</p>
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white">{k.val}</h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Orders Preview */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg">Recent Orders</h3>
                  <button onClick={()=>setTab('orders')} className="text-emerald-600 dark:text-emerald-400 font-bold text-sm hover:underline">View All Orders</button>
                </div>
                {myOrders.length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4"><Truck className="w-8 h-8 text-slate-400"/></div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">No orders yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 dark:bg-slate-900/50 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        <tr>
                          <th className="px-6 py-4">Order ID</th>
                          <th className="px-6 py-4">Buyer</th>
                          <th className="px-6 py-4">Amount</th>
                          <th className="px-6 py-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {myOrders.slice(0, 5).map(o => (
                          <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">{o.id.substring(0, 8).toUpperCase()}</td>
                            <td className="px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-300">{o.buyerName || 'Buyer'}</td>
                            <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">₹{o.totalAmount?.toLocaleString()}</td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                                o.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 
                                o.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 
                                'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                              }`}>{o.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'products' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden animate-fade-up">
              {myProducts.length === 0 ? (
                <div className="p-16 flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-slate-100 dark:border-slate-800">
                    <Package className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No Products Listed</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">Start adding your textile products to the marketplace to receive B2B orders.</p>
                  <button onClick={openAdd} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-500/20">
                    <Plus size={18} /> Add First Product
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-900/80 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">Product Details</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Stock</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                      {myProducts.map(p => (
                        <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                              <div className="w-14 h-14 bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 p-1">
                                <img src={p.images?.[0]} alt="" className="w-full h-full object-cover rounded-md" />
                              </div>
                              <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm mb-0.5">{p.title}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[250px] font-medium">{p.subtitle || 'No subtitle'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                              {p.category}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm font-black text-slate-900 dark:text-white">₹{p.price?.toLocaleString()}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Bulk: ₹{p.bulkPrice?.toLocaleString()}</div>
                          </td>
                          <td className="px-6 py-4">
                            {p.stock > 0 ? (
                              <div className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                                <div className={`w-2 h-2 rounded-full ${p.stock > 20 ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]'}`}></div>
                                {p.stock}
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-sm font-bold text-rose-600 dark:text-rose-400">
                                <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
                                Out of Stock
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => openEdit(p)} className="p-2 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-lg transition-colors font-semibold text-xs flex items-center gap-1">
                                <Edit2 size={14} /> Edit
                              </button>
                              <button onClick={() => deleteProduct(p.id)} className="p-2 text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30 hover:bg-rose-100 dark:hover:bg-rose-900/50 rounded-lg transition-colors font-semibold text-xs flex items-center gap-1">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'pending-orders' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden animate-fade-up">
              {myOrders.filter(o => o.status !== 'Completed').length === 0 ? (
                <div className="p-16 flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-slate-100 dark:border-slate-800">
                    <Truck className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No Pending Orders</h3>
                  <p className="text-slate-500 dark:text-slate-400 max-w-sm">You've cleared all your active orders. Great job!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-900/80 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">Order Ref</th>
                        <th className="px-6 py-4">Buyer Details</th>
                        <th className="px-6 py-4">Items</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4">Status & Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                      {myOrders.filter(o => o.status !== 'Completed').map(o => (
                        <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">
                            {o.id.startsWith('PO-') ? o.id : 'PO-' + o.id.slice(-8).toUpperCase()}
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-bold text-sm text-slate-900 dark:text-white mb-0.5">{o.buyerName}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{o.buyerEmail}</p>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1.5">
                              {o.items?.map((item, idx) => (
                                <p key={idx} className="text-xs font-medium text-slate-700 dark:text-slate-300">
                                  <span className="font-bold text-slate-900 dark:text-white mr-1">{item.quantity}×</span> {item.title}
                                </p>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-black text-slate-900 dark:text-white">
                            ₹{o.totalAmount?.toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <select
                                value={o.status}
                                onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                                className={`text-sm font-bold rounded-xl px-4 py-2.5 outline-none cursor-pointer border shadow-sm ${
                                  o.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/40 dark:text-amber-400 dark:border-amber-700/50' : 
                                  'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/40 dark:text-blue-400 dark:border-blue-700/50'
                                } hover:opacity-90 transition-all appearance-none pr-10 relative`}
                                style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22currentColor%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px top 50%', backgroundSize: '10px auto' }}
                              >
                                <option className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white py-2 text-sm" value="Pending">⏳ Pending</option>
                                <option className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white py-2 text-sm" value="Accepted">👍 Accepted</option>
                                <option className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white py-2 text-sm" value="Preparing">📦 Preparing</option>
                                <option className="bg-white text-slate-900 dark:bg-slate-800 dark:text-white py-2 text-sm" value="Ready for Dispatch">🚚 Ready for Dispatch</option>
                              </select>
                              <button onClick={() => updateOrderStatus(o.id, 'Completed')} className="flex items-center justify-center p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors border border-emerald-200 dark:border-emerald-800" title="Mark as Completed">
                                <CheckCircle size={20} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'completed-orders' && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden animate-fade-up">
              {myOrders.filter(o => o.status === 'Completed').length === 0 ? (
                <div className="p-16 flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-slate-100 dark:border-slate-800">
                    <CheckCircle className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No Completed Orders</h3>
                  <p className="text-slate-500 dark:text-slate-400 max-w-sm">Orders you mark as completed will appear here.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-900/80 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">Order Ref</th>
                        <th className="px-6 py-4">Buyer Details</th>
                        <th className="px-6 py-4">Items</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                      {myOrders.filter(o => o.status === 'Completed').map(o => (
                        <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">
                            {o.id.startsWith('PO-') ? o.id : 'PO-' + o.id.slice(-8).toUpperCase()}
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-bold text-sm text-slate-900 dark:text-white mb-0.5">{o.buyerName}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{o.buyerEmail}</p>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1.5">
                              {o.items?.map((item, idx) => (
                                <p key={idx} className="text-xs font-medium text-slate-700 dark:text-slate-300">
                                  <span className="font-bold text-slate-900 dark:text-white mr-1">{item.quantity}×</span> {item.title}
                                </p>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-black text-slate-900 dark:text-white">
                            ₹{o.totalAmount?.toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-400 dark:border-emerald-700/50">
                                ✅ Completed
                              </span>
                              <button 
                                onClick={() => sendInvoice(o.id)}
                                disabled={invoiceStatus[o.id] === 'sending' || invoiceStatus[o.id] === 'sent'}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                                  invoiceStatus[o.id] === 'sent' 
                                    ? 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/40 dark:text-blue-400 dark:border-blue-700/50 cursor-default' 
                                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-600 dark:hover:bg-slate-700 dark:hover:text-white shadow-sm'
                                }`}
                              >
                                {invoiceStatus[o.id] === 'sending' ? (
                                  <>
                                    <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                                    Generating...
                                  </>
                                ) : invoiceStatus[o.id] === 'sent' ? (
                                  <>
                                    <Mail size={14} />
                                    Sent to Buyer
                                  </>
                                ) : (
                                  <>
                                    <FileText size={14} />
                                    Email Invoice
                                  </>
                                )}
                              </button>
                              <button 
                                onClick={() => window.open(`/invoice/${o.id}`, '_blank', 'width=900,height=1000,scrollbars=yes,resizable=yes')}
                                className="flex items-center justify-center p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:text-slate-400 dark:hover:text-emerald-400 dark:hover:bg-emerald-900/30 transition-colors border border-transparent" 
                                title="View Invoice"
                              >
                                <Eye size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};
