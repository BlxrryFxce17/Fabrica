import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Save, User, Building, MapPin, Phone, ShieldCheck, Banknote, Briefcase } from 'lucide-react';

export const ProfilePage = () => {
  const { currentUser, updateProfile } = useApp();

  const [formData, setFormData] = useState({});
  const [initialData, setInitialData] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (currentUser) {
      const data = {
        name: currentUser.name || '',
        email: currentUser.email || '',
        businessName: currentUser.businessName || '',
        businessType: currentUser.businessType || '',
        contact: currentUser.contact || '',
        address: currentUser.address || '',
        certifications: currentUser.certifications || '',
        productionCapacity: currentUser.productionCapacity || '',
        bankDetails: currentUser.bankDetails || '',
      };
      setFormData(data);
      setInitialData(data);
    }
  }, [currentUser]);

  const hasChanges = JSON.stringify(formData) !== JSON.stringify(initialData);

  if (!currentUser) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Please log in to view your profile</h2>
      </div>
    );
  }

  const isSupplier = currentUser.role === 'supplier';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    const success = await updateProfile(formData);

    setIsSaving(false);
    if (success) {
      setInitialData(formData); // Reset changes baseline
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  return (
    <div className="container mx-auto py-12 px-4 max-w-3xl">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">

        {/* Header */}
        <div className="bg-slate-50 dark:bg-slate-800/50 p-8 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center shadow-inner">
              <User size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {isSupplier ? 'Supplier Profile' : 'Buyer Profile'}
              </h1>
              <p className="text-slate-500 dark:text-slate-400">Manage your account information and preferences</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Common Fields */}
            {(!isSupplier) && (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                  <User size={16} /> Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all"
                />
              </div>
            )}

            {isSupplier && (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                  <Briefcase size={16} /> Business Name
                </label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName || ''}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                onChange={handleChange}
                disabled
                className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-slate-500 cursor-not-allowed dark:bg-slate-950 dark:border-slate-800 dark:text-slate-500"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                <Phone size={16} /> Phone Number
              </label>
              <input
                type="text"
                name="contact"
                value={formData.contact || ''}
                onChange={handleChange}
                placeholder="Enter Your Phone Number"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                <MapPin size={16} /> {isSupplier ? 'Factory Location' : 'Default Shipping Address'}
              </label>
              <textarea
                name="address"
                value={formData.address || ''}
                onChange={handleChange}
                rows={3}
                placeholder={isSupplier ? 'Enter full factory address' : 'Enter shipping address'}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all resize-none"
              />
            </div>

            {/* Supplier Specific Fields */}
            {isSupplier && (
              <>
                <div className="space-y-2 md:col-span-2 mt-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 border-b border-slate-100 dark:border-slate-800 pb-2">Business Details</h3>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                    <Building size={16} /> Monthly Production Capacity
                  </label>
                  <input
                    type="text"
                    name="productionCapacity"
                    value={formData.productionCapacity || ''}
                    onChange={handleChange}
                    placeholder="e.g. 50,000 meters/month"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                    <ShieldCheck size={16} /> Certifications
                  </label>
                  <input
                    type="text"
                    name="certifications"
                    value={formData.certifications || ''}
                    onChange={handleChange}
                    placeholder="e.g. ISO 9001, Oeko-Tex"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
                    <Banknote size={16} /> Bank Account Details (For Invoicing)
                  </label>
                  <textarea
                    name="bankDetails"
                    value={formData.bankDetails || ''}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Bank Name, Account No, Routing/SWIFT"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white transition-all resize-none"
                  />
                </div>
              </>
            )}

          </div>

          {/* Footer Actions */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={isSaving || !hasChanges}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all shadow-sm ${
                !hasChanges
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                  : saveSuccess
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25 hover:shadow-lg hover:-translate-y-0.5'
                  : 'bg-slate-900 dark:bg-emerald-500 hover:bg-slate-800 dark:hover:bg-emerald-600 text-white shadow-slate-900/20 dark:shadow-emerald-500/20 hover:shadow-lg hover:-translate-y-0.5'
              }`}
            >
              {isSaving ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : saveSuccess ? (
                <ShieldCheck size={18} />
              ) : (
                <Save size={18} />
              )}
              {isSaving ? 'Saving...' : saveSuccess ? 'Saved!' : 'Apply Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
