import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Shield, Zap, TrendingUp, CheckCircle, Truck, Bot, Package, Star, PlayCircle, Sparkle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Hero } from './Hero';

// Simple product card for the landing page to match the screenshot exactly
const LandingProductCard = ({ product }) => {
  const navigate = useNavigate();
  return (
    <div
      className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer border border-slate-100 dark:border-slate-700 flex flex-col h-full"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative h-56 bg-slate-100 dark:bg-slate-700">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1542272201-b1ca555f8505?auto=format&fit=crop&w=600&q=80'}
          alt={product.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          {product.category}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-4">{product.title}</h3>
        <div className="flex justify-between items-end mt-auto">
          <div>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white">₹{product.price}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">/ meter</span>
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500">{product.stock || 0} in stock</span>
        </div>
      </div>
    </div>
  );
};

export const LandingPage = () => {
  const navigate = useNavigate();
  const { products, users } = useApp();

  const fabricTypes = [
    { name: 'Cotton', img: 'https://images.unsplash.com/photo-1589932142273-0100f7236528?auto=format&fit=crop&w=400&q=80' },
    { name: 'Silk', img: 'https://images.unsplash.com/photo-1554522965-dbd8e96bf7fb?auto=format&fit=crop&w=400&q=80' },
    { name: 'Denim', img: 'https://images.unsplash.com/photo-1582211537237-7f938f36c535?auto=format&fit=crop&w=400&q=80' },
    { name: 'Linen', img: 'https://images.unsplash.com/photo-1620799139824-0466480b06ab?auto=format&fit=crop&w=400&q=80' },
    { name: 'Wool', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Polyester', img: 'https://images.unsplash.com/photo-1605330366663-8a3068e1abec?auto=format&fit=crop&w=400&q=80' }
  ];

  // Get 3 featured products
  const featuredProducts = (products || []).slice(0, 3);

  // Get real suppliers from users data
  const realSuppliers = (users || []).filter(u => u.role === 'supplier').map((supplier, idx) => {
    const productsCount = (products || []).filter(p => p.supplierId === supplier.id).length;
    const name = supplier.businessName || supplier.name || 'Unknown Supplier';
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const location = supplier.address ? supplier.address.split(',')[0] : 'India';
    const type = supplier.businessType || 'Supplier';

    const colors = [
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
    ];
    const color = colors[idx % colors.length];

    return { initials, color, name, type, location, productsCount };
  });

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">

      <div className="container" style={{ paddingTop: '24px' }}>
        <Hero />
      </div>

      {/* SECTION 2: Browse Fabric Types & Featured Products */}
      <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Browse Fabric Types */}
        <div className="mb-24">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white text-center mb-10 tracking-tight">
            Browse Fabric Types
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {fabricTypes.map((type, idx) => (
              <button
                key={idx}
                onClick={() => navigate(`/search?cat=${encodeURIComponent(type.name)}`)}
                className="px-6 py-3 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-sm shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700 transition-all hover:bg-emerald-50 dark:hover:bg-slate-700 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-200 dark:hover:border-slate-600"
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
            <div>
              <p className="text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase mb-2">HANDPICKED FOR YOU</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Featured Products
              </h2>
            </div>
            <button
              onClick={() => navigate('/search')}
              className="mt-4 md:mt-0 text-sm font-bold text-emerald-600 dark:text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 flex items-center transition-colors"
            >
              View All Products <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map(product => (
              <LandingProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Mills and Export Houses */}
        {realSuppliers.length > 0 && (
          <div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
              <div>
                <p className="text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase mb-2">THE SUPPLY SIDE</p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Verified Mills & Exporters
                </h2>
              </div>
              <button
                className="mt-4 md:mt-0 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center transition-colors"
              >
              </button>
            </div>

            <div className="flex flex-col gap-4 max-w-3xl mx-auto md:mx-0">
              {realSuppliers.map((supplier, idx) => (
                <div key={idx} className="flex items-center justify-between p-5 bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-800 transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${supplier.color}`}>
                      {supplier.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{supplier.name}</h3>
                        <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-50 dark:fill-slate-900" />
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                        {supplier.location} · {supplier.type}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-extrabold text-slate-900 dark:text-white text-xl">{supplier.productsCount}</div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">items</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 3: Supplier CTA Hero */}
      <section className="relative w-full py-24 flex items-center justify-center overflow-hidden border-t border-slate-200 dark:border-slate-800">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url(/landing_hero.png)', filter: 'brightness(0.3)' }}
        />
        <div className="absolute inset-0 bg-slate-900/50 z-10"></div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight drop-shadow-lg">
            Ready to Supply?
          </h2>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl font-medium leading-relaxed drop-shadow-md">
            Join 500+ verified suppliers on Fabrica and grow your textile business with AI-powered tools and a nationwide buyer network.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => navigate('/account')}
              className="w-full sm:w-auto px-8 py-3 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full font-bold text-sm border border-slate-600 shadow-xl transition-all flex items-center justify-center group"
            >
              Start Selling Today
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate('/search')}
              className="w-full sm:w-auto px-8 py-3 bg-transparent hover:bg-white/10 text-white backdrop-blur-sm border border-white/30 rounded-full font-bold text-sm transition-all"
            >
              Browse Products
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
