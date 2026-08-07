import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Layers, ShoppingBag, Factory, Eye, EyeOff, CheckCircle2, ArrowRight, ArrowLeft,
  Sparkles, Building2, Globe, Tag, Target, Check, Sparkle
} from 'lucide-react';

export const LoginPage = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const [isSignUp, setIsSignUp] = useState(true);

  React.useEffect(() => {
    if (location.pathname === '/login') {
      setIsSignUp(false);
    } else {
      setIsSignUp(true);
    }
  }, [location.pathname]);

  const [role, setRole] = useState('buyer');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  // Onboarding wizard step: 0 = Initial Reg/Login form, 1 = Business Details, 2 = Material Preferences, 3 = Primary Goals
  const [onboardingStep, setOnboardingStep] = useState(0);

  // Initial Form State (Identical fields for ALL account types: Name, Email, Password, Role)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Onboarding Carousel State
  const [onboardingData, setOnboardingData] = useState({
    companyName: '',
    businessType: 'Fashion Brand',
    city: '',
    preferredMaterials: ['Organic Cotton', 'Selvedge Denim'],
    monthlyVolume: '500m - 5,000m',
    primaryGoal: 'Fast MOQ Quotes & Wholesale Prices'
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Initial Form Submit
  const handleInitialSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isSignUp) {
      // Real login
      if (!form.email || !form.password) {
        setError('Email and password are required');
        return;
      }
      setLoading(true);
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: form.email, password: form.password })
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Login failed');
          setLoading(false);
          return;
        }
        login(data.user, data.token);
        if (data.user.role === 'buyer') navigate('/search');
        else navigate('/dashboard');
      } catch (err) {
        setError('Could not connect to server. Please try again.');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!form.fullName || !form.email || !form.password) {
      setError('Name, email and password are required');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/check-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email })
      });
      
      let data;
      try {
        data = await res.json();
      } catch (e) {
        // Invalid JSON (e.g. 404 HTML fallback from Vite). Fallback to available.
        data = { available: true };
      }

      if (!res.ok && data.error) {
        setError(data.error || 'User with this email already exists');
        setLoading(false);
        return;
      }
    } catch (err) {
      // Network failure, allow to proceed. Registration will catch duplicates.
    }
    setLoading(false);

    // Move to Onboarding Carousel Step 1 (or Step 2 for buyers)
    setOnboardingStep(role === 'buyer' ? 2 : 1);
  };

  // Toggle material selection in onboarding
  const toggleMaterial = (mat) => {
    setOnboardingData(prev => ({
      ...prev,
      preferredMaterials: prev.preferredMaterials.includes(mat)
        ? prev.preferredMaterials.filter(m => m !== mat)
        : [...prev.preferredMaterials, mat]
    }));
  };

  // Final Onboarding Complete — registers user via real API
  const handleFinishOnboarding = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          password: form.password,
          role: role,
          businessName: onboardingData.companyName || '',
          businessType: onboardingData.businessType || '',
          address: onboardingData.city || '',
          preferredFabrics: onboardingData.preferredMaterials,
          primaryGoal: onboardingData.primaryGoal
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed');
        setLoading(false);
        return;
      }
      login(data.user, data.token);
      if (data.user.role === 'buyer') navigate('/search');
      else navigate('/dashboard');
    } catch (err) {
      setError('Could not connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (demoUser) => {
    login(demoUser, 'demo_token_' + demoUser.id);
    if (demoUser.role === 'buyer') navigate('/search');
    else navigate('/dashboard');
  };

  const materialOptions = [
    'Organic Cotton', 'Raw Silk', 'Selvedge Denim', 'Flax Linen',
    'Cotton Velvet', 'Recycled Yarns', 'Canvas Cloth', 'Silk Chiffon', 'Spandex Blends'
  ];

  return (
    <div className="dark h-screen overflow-hidden flex bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans">
      {/* Left Container - Brand Illustration */}
      <div 
        className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center relative overflow-hidden shadow-2xl"
      >
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 scale-105" 
          style={{ backgroundImage: 'url(/login-bg.png)', filter: 'brightness(0.4) saturate(1.2)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-transparent to-slate-900/80 z-10" />
        
        {/* Floating Brand Content */}
        <div className="relative z-20 w-full max-w-xl px-8 flex flex-col items-center transform -translate-y-8">
          <div className="flex items-center justify-center mb-8 backdrop-blur-md bg-white/10 p-6 px-10 rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all hover:bg-white/15">
            <img src="/fabrica_logo-removebg-preview.png" alt="Fabrica Logo" className="h-16 object-contain drop-shadow-xl" />
            <h1 className="text-5xl font-extrabold tracking-tight text-white ml-6 drop-shadow-lg">
              Fabrica
            </h1>
          </div>
          <p className="text-xl text-emerald-50/90 mb-8 text-center max-w-lg font-medium drop-shadow-md leading-relaxed">
            Connecting textile manufacturers with global buyers through AI-powered sourcing.
          </p>
        </div>
      </div>

      {/* Right Container - Form */}
      <div className="lg:flex-1 lg:w-1/2 flex flex-col items-center justify-center px-8 py-2 bg-white dark:bg-slate-900">
        <form onSubmit={handleInitialSubmit} className="w-full max-w-md space-y-4 overflow-y-auto custom-scrollbar pr-2">
          {/* Auth Mode Toggle */}
          <div className="flex items-center justify-between w-full">
            <h2 className="text-3xl font-extrabold tracking-tighter text-slate-900 dark:text-white">
              {isSignUp ? 'Join the Textile Network' : 'Welcome Back'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setError('');
                setIsSignUp(!isSignUp);
              }}
              className="text-sm font-medium text-emerald-500 hover:text-emerald-400 transition-colors"
            >
              {isSignUp ? 'Sign In' : 'Create Account'}
            </button>
          </div>

          <p className="text-sm text-slate-500 dark:text-slate-400 w-full">
            {isSignUp
              ? 'Enter your details to create your account and access the textile marketplace.'
              : 'Sign in to access your orders, quotes, and mill catalogs.'}
          </p>

          {/* Sign Up Form */}
          {isSignUp && (
            <>
              {/* Role Selection */}
              <div className="space-y-4">
                <h3 className="font-semibold text-xs tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                  I'm a
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {/* Buyer Option */}
                  <label
                    onClick={() => setRole('buyer')}
                    className={`${role === 'buyer'
                      ? 'border-emerald-500 bg-emerald-900/30'
                      : 'border-slate-700 bg-slate-800/80 hover:bg-slate-700'} relative cursor-pointer flex flex-col items-center p-3 rounded-xl border-2 transition-all`}
                  >
                    <ShoppingBag className="h-5 w-5 mb-1"
                      color={role === 'buyer' ? '#10B981' : '#94A3B8'} />
                    <span className={`font-semibold text-sm ${role === 'buyer' ? 'text-emerald-400' : 'text-slate-300'}`}>{role === 'buyer' ? 'Buyer' : "I'm a buyer"}</span>
                    <p className={`text-[10px] mt-0.5 ${role === 'buyer' ? 'text-emerald-500/80' : 'text-slate-400'}`}>Source fabrics & apparel</p>
                    {role === 'buyer' && (
                      <CheckCircle2 className="absolute top-2 right-2 h-4 w-4 text-emerald-500" />
                    )}
                  </label>

                  {/* Supplier Option */}
                  <label
                    onClick={() => setRole('supplier')}
                    className={`${role === 'supplier'
                      ? 'border-emerald-500 bg-emerald-900/30'
                      : 'border-slate-700 bg-slate-800/80 hover:bg-slate-700'} relative cursor-pointer flex flex-col items-center p-3 rounded-xl border-2 transition-all`}
                  >
                    <Factory className="h-5 w-5 mb-1"
                      color={role === 'supplier' ? '#10B981' : '#94A3B8'} />
                    <span className={`font-semibold text-sm ${role === 'supplier' ? 'text-emerald-400' : 'text-slate-300'}`}>{role === 'supplier' ? 'Supplier' : "I'm a seller"}</span>
                    <p className={`text-[10px] mt-0.5 ${role === 'supplier' ? 'text-emerald-500/80' : 'text-slate-400'}`}>List inventory & mills</p>
                    {role === 'supplier' && (
                      <CheckCircle2 className="absolute top-2 right-2 h-4 w-4 text-emerald-500" />
                    )}
                  </label>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-2">
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Ananya Roy"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      placeholder="At least 8 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="w-full px-4 py-2 pr-10 rounded-lg border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 dark:text-slate-300 hover:text-slate-300 dark:hover:text-slate-400 transition-colors"
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Confirm Password</label>
                  <div className="relative">
                    <input
                      type={showConfirmPass ? 'text' : 'password'}
                      required
                      placeholder="Re-enter password"
                      value={form.confirmPassword}
                      onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                      className="w-full px-4 py-3 pr-10 rounded-lg border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 dark:text-slate-300 hover:text-slate-300 dark:hover:text-slate-400 transition-colors"
                    >
                      {showConfirmPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-500 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-colors transform hover:-translate-y-0.5 shadow-lg"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white mr-2" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                    </svg>
                    Creating account...
                  </>
                ) : (
                  <>
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
              
              <p className="mt-4 text-sm text-center text-slate-400">
                Already have an account?{' '}
                <button type="button" className="font-medium text-emerald-500 hover:text-emerald-400 transition-colors" onClick={() => setIsSignUp(false)}>
                  Sign in
                </button>
              </p>
            </>
          )}

          {/* Sign In Form */}
          {!isSignUp && (
            <>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="w-full px-4 py-3 pr-10 rounded-lg border border-slate-700 bg-slate-900/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 dark:text-slate-300 hover:text-slate-300 dark:hover:text-slate-400 transition-colors"
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-500 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-colors transform hover:-translate-y-0.5 shadow-lg"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white mr-2" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                    </svg>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>

              <p className="mt-4 text-sm text-center text-slate-400">
                Don't have an account?{' '}
                <button type="button" className="font-medium text-emerald-500 hover:text-emerald-400 transition-colors" onClick={() => setIsSignUp(true)}>
                  Sign up
                </button>
              </p>
            </>
          )}

          {/* Demo Accounts Section */}
          {!isSignUp && (
            <div className="mt-8 pt-4 border-t border-slate-700/50">
              <p className="text-sm text-slate-400 mb-2">
                Or try a demo account:
              </p>
              <div className="flex flex-col space-y-3">
                <button
                  type="button"
                  onClick={() => handleDemoLogin({ id: 1, name: 'Alex Morgan', email: 'buyer@example.com', role: 'buyer' })}
                  className="w-full flex items-center justify-start px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 transition-colors"
                >
                  <ShoppingBag className="h-5 w-5 mr-3 text-emerald-500" />
                  <div className="text-left">
                    <span className="font-medium text-slate-200">Buyer Demo</span>
                    <p className="text-xs text-slate-400">alex.buyer@example.com / password123</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoLogin({ id: 2, name: 'Priya Sharma', email: 'supplier@example.com', role: 'supplier' })}
                  className="w-full flex items-center justify-start px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 transition-colors"
                >
                  <Factory className="h-5 w-5 mr-3 text-emerald-500" />
                  <div className="text-left">
                    <span className="font-medium text-slate-200">Supplier Demo</span>
                    <p className="text-xs text-slate-400">priya.supplier@example.com / password123</p>
                  </div>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Onboarding Steps */}
      {onboardingStep > 0 && onboardingStep < 4 && (
        <div className="fixed inset-0 bg-gray-50 dark:bg-slate-900/80 bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl w-full max-w-md p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar">
            <button
              onClick={() => setOnboardingStep(0)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-500 transition-colors p-1"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {/* Step 1: Business Details */}
            {onboardingStep === 1 && (
              <>
                <h2 className="text-2xl font-bold tracking-tighter text-center mb-6 text-slate-900 dark:text-white">
                  Tell us about your business
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      required
                      value={onboardingData.companyName}
                      onChange={(e) => setOnboardingData({ ...onboardingData, companyName: e.target.value })}
                      placeholder="Aura Apparel Studio"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                      Business Type
                    </label>
                    <select
                      value={onboardingData.businessType}
                      onChange={(e) => setOnboardingData({ ...onboardingData, businessType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      {role === 'buyer' ? (
                        <>
                          <option value="Fashion Brand">Fashion Brand</option>
                          <option value="Independent Designer">Independent Designer</option>
                          <option value="Garment Manufacturer">Garment Manufacturer</option>
                          <option value="Retailer">Retailer</option>
                        </>
                      ) : (
                        <>
                          <option value="Textile Mill">Textile Mill</option>
                          <option value="Fabric Supplier">Fabric Supplier</option>
                          <option value="Yarn Manufacturer">Yarn Manufacturer</option>
                          <option value="Trims & Accessories">Trims & Accessories</option>
                        </>
                      )}
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      value={onboardingData.city}
                      onChange={(e) => setOnboardingData({ ...onboardingData, city: e.target.value })}
                      placeholder="New York, NY"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white dark:bg-slate-800 dark:border-slate-700 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => setOnboardingStep(0)}
                    className="px-4 py-2 text-sm font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={() => setOnboardingStep(2)}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-colors transform hover:-translate-y-0.5 shadow-lg"
                  >
                    Next <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {/* Step 2: Material Preferences */}
            {onboardingStep === 2 && (
              <>
                <h2 className="text-2xl font-bold tracking-tighter text-center mb-6 text-slate-900 dark:text-white">
                  {role === 'buyer' ? 'Select your preferred materials' : 'Select the materials you supply'}
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-8">
                  {role === 'buyer' ? 'Choose the materials you work with most frequently' : 'Choose the materials you manufacture or source'}
                </p>

                <div className="space-y-4">
                  {materialOptions.map((material, index) => (
                    <div key={index} className="flex items-center p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                      <div className="flex-1">
                        <span className="font-medium text-sm">{material}</span>
                      </div>
                      <div className="flex-shrink-0">
                        <label className="relative cursor-pointer">
                          <input
                            type="checkbox"
                            checked={onboardingData.preferredMaterials.includes(material)}
                            onChange={() => toggleMaterial(material)}
                            className="sr-only peer"
                          />
                          <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center hover:border-emerald-400 peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-colors">
                            {onboardingData.preferredMaterials.includes(material) && (
                              <Check className="h-3 w-3" />
                            )}
                          </div>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-slate-400 dark:text-slate-300 text-center mt-4">
                  Select at least one material
                </p>

                <div className="flex justify-between items-center pt-6 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => setOnboardingStep(role === 'buyer' ? 0 : 1)}
                    className="px-4 py-2 text-sm font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={() => role === 'buyer' ? handleFinishOnboarding() : setOnboardingStep(3)}
                    disabled={(role === 'buyer' ? loading : false) || onboardingData.preferredMaterials.length === 0}
                    className={`px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-colors transform hover:-translate-y-0.5 shadow-lg flex items-center ${
                      ((role === 'buyer' ? loading : false) || onboardingData.preferredMaterials.length === 0) ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {role === 'buyer' ? (
                      loading ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white mr-2" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                          </svg>
                          Creating account...
                        </>
                      ) : (
                        <>
                          Get Started <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )
                    ) : (
                      <>
                        Next <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Primary Goals */}
            {onboardingStep === 3 && (
              <>
                <h2 className="text-2xl font-bold tracking-tighter text-center mb-6 text-slate-900 dark:text-white">
                  What's your primary goal?
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-8">
                  Help us tailor your experience
                </p>

                <div className="space-y-4">
                  {(role === 'buyer' ? [
                    { id: 1, label: 'Fast MOQ Quotes & Wholesale Prices', desc: 'Get quick quotes and competitive pricing' },
                    { id: 2, label: 'Sustainable & Eco-friendly Sourcing', desc: 'Find suppliers with sustainable practices' },
                    { id: 3, label: 'Private Label Manufacturing', desc: 'Create your own branded products' },
                    { id: 4, label: 'Sample Development & Testing', desc: 'Develop and test product samples' }
                  ] : [
                    { id: 1, label: 'Expand to Global Markets', desc: 'Reach international buyers' },
                    { id: 2, label: 'Find Long-term Bulk Buyers', desc: 'Connect with stable fashion brands' },
                    { id: 3, label: 'Promote Sustainable Fabrics', desc: 'Highlight your eco-friendly catalog' },
                    { id: 4, label: 'Clear Excess Inventory', desc: 'Sell deadstock and surplus materials' }
                  ]).map((goal) => (
                    <label key={goal.id} className={`relative cursor-pointer flex flex-col items-center p-4 rounded-lg border transition-all ${onboardingData.primaryGoal === goal.label ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'}`}>
                      <div className="flex items-center space-x-3 mb-2">
                        <Sparkles className="h-5 w-5" color={onboardingData.primaryGoal === goal.label ? '#10B981' : '#6B7280'} />
                        <span className="font-medium text-sm">{goal.label}</span>
                      </div>
                      <p className="text-xs text-slate-400 dark:text-slate-300 text-center">{goal.desc}</p>
                      {onboardingData.primaryGoal === goal.label && (
                        <CheckCircle2 className="absolute top-2 right-2 h-4 w-4 text-emerald-500" />
                      )}
                    </label>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => setOnboardingStep(2)}
                    className="px-4 py-2 text-sm font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={handleFinishOnboarding}
                    disabled={loading}
                    className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-colors transform hover:-translate-y-0.5 shadow-lg"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white mr-2" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                        </svg>
                        Creating account...
                      </>
                    ) : (
                      <>
                        Get Started <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
