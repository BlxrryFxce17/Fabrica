import React from 'react';
import { Hexagon, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
              <Hexagon className="w-6 h-6 text-white" fill="rgba(255,255,255,0.2)" />
            </div>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Fabrica</span>
          </div>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-sm leading-relaxed">
            India's premier B2B textile marketplace connecting verified suppliers with buyers. Source premium fabrics with AI intelligence and confidence.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 text-sm">
              <Mail className="w-4 h-4 text-emerald-500" />
              <span>hello@Fabrica.in</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 text-sm">
              <Phone className="w-4 h-4 text-emerald-500" />
              <span>+91 98765 43210</span>
            </div>
          </div>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-wider mb-6">Marketplace</h4>
          <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/search" className="hover:text-emerald-500 transition-colors cursor-pointer">Browse Fabrics</Link></li>
            <li><Link to="/search?cat=Cotton" className="hover:text-emerald-500 transition-colors cursor-pointer">Cotton Collection</Link></li>
            <li><Link to="/search?cat=Silk" className="hover:text-emerald-500 transition-colors cursor-pointer">Silk Collection</Link></li>
            <li><Link to="/search?cat=Linen" className="hover:text-emerald-500 transition-colors cursor-pointer">Premium Linen</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-wider mb-6">Suppliers</h4>
          <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/account" className="hover:text-emerald-500 transition-colors cursor-pointer">Become a Supplier</Link></li>
            <li><Link to="/dashboard" className="hover:text-emerald-500 transition-colors cursor-pointer">Seller Dashboard</Link></li>
            <li><Link to="/" className="hover:text-emerald-500 transition-colors cursor-pointer">Verification Process</Link></li>
            <li><Link to="/" className="hover:text-emerald-500 transition-colors cursor-pointer">Success Stories</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 dark:text-white uppercase text-sm tracking-wider mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/" className="hover:text-emerald-500 transition-colors cursor-pointer">About Us</Link></li>
            <li><Link to="/" className="hover:text-emerald-500 transition-colors cursor-pointer">Careers</Link></li>
            <li><Link to="/" className="hover:text-emerald-500 transition-colors cursor-pointer">Help Center</Link></li>
            <li><Link to="/" className="hover:text-emerald-500 transition-colors cursor-pointer">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-500 dark:text-slate-500">
          &copy; {new Date().getFullYear()} Fabrica Technologies Pvt. Ltd. All rights reserved.
        </p>
        <div className="flex gap-6 text-xs text-slate-500 dark:text-slate-500">
          <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};
