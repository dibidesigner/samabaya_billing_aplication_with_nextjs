import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { tokenSliceapicall } from '../redux/tokenSlice';
import imageObj from '../imageObj';
import { useAppDispatch } from '../redux/store';
import axiosInstance from '../apiinstance/apiUrl';
import Apilist from '../apiinstance/Apilist';
import {
  Store,
  ShoppingBag,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Receipt,
  UserCheck,
  Phone,
  Zap,
  BarChart3,
  HelpCircle,
  KeyRound
} from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [activeTab, setActiveTab] = useState<'admin' | 'staff'>('admin');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailOrMobile.trim() || !password.trim()) {
      toast.error('Please enter both Email/Mobile and Password');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        email: emailOrMobile,
        mobile: emailOrMobile,
        password,
      };

      const result = await axiosInstance.post(Apilist.login, payload);

      if (!result?.data?.success) {
        toast.error(result?.data?.message || 'Failed to login. Please check credentials.');
      }

      await dispatch(tokenSliceapicall());

      if (result?.data?.user?.role === 'staff') {
        toast.success('Welcome! Redirecting to Delivery Agent portal...');
        navigate('/deliveryscreen');
        return;
      } else {
        toast.success('Login successful! Welcome to Dashboard');
        navigate('/dashboard');
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = (role: 'admin' | 'staff') => {
    setActiveTab(role);
    if (role === 'admin') {
      setEmailOrMobile('admin@sisupalgarh.com');
      setPassword('admin123');
      toast.info('Loaded sample Admin credentials');
    } else {
      setEmailOrMobile('staff@sisupalgarh.com');
      setPassword('staff123');
      toast.info('Loaded sample Delivery Staff credentials');
    }
  };

  const handleForgotPassword = () => {
    toast.info('Please contact your Store System Administrator to reset your password.', {
      autoClose: 5000,
    });
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-950 text-slate-100 relative overflow-hidden font-sans selection:bg-emerald-500 selection:text-white">
      {/* Background Glowing Mesh Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-teal-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-40 right-10 w-96 h-96 bg-amber-500/15 rounded-full blur-[128px] pointer-events-none" />

      {/* Decorative Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="w-full min-h-screen flex flex-col lg:flex-row relative z-10">

        {/* LEFT PANEL - Hero Branding Showcase (Desktop) */}
        <div className="hidden lg:flex lg:w-7/12 flex-col justify-between p-12 relative overflow-hidden  border-slate-800/60">

          {/* Subtle Store Background Image Overlay */}
          {imageObj.loginbgimage && (
            <div
              className="absolute inset-0 opacity-70 bg-cover bg-center mix-blend-overlay pointer-events-none transition-opacity duration-700 hover:opacity-20"
              style={{ backgroundImage: `url(${imageObj.loginbgimage})` }}
            />
          )}


          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl  flex items-center justify-center">
                {imageObj.orginallogo || imageObj.logo ? (
                  <img
                    src={imageObj.orginallogo || imageObj.logo}
                    alt="Sisupalgarh Cooperative Logo"
                    className="w-full h-full object-contain rounded-xl bg-white p-1"
                  />
                ) : (
                  <Store className="w-6 h-6 text-emerald-300" />
                )}
              </div>
              <div>
                <h2 className="font-bold text-lg tracking-wide text-white flex items-center gap-2">
                  Sisupalgarh Samabaya Store
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-00 border border-emerald-500/30">
                    Cooperative POS
                  </span>
                </h2>
                <p className="text-xs text-slate-100">Farmers & Consumers Cooperative Society Ltd.</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-950/80 border border-emerald-800/50 px-3.5 py-1.5 rounded-full shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Billing System
            </div>
          </div>




        </div>

        {/* RIGHT PANEL - Login Form Section */}
        <div className="w-full lg:w-5/12 flex items-center justify-center p-6 sm:p-10 lg:p-12 relative z-10">
          <div className="w-full max-w-md space-y-6">

            {/* Mobile Header Logo Banner */}
            <div className="lg:hidden flex flex-col items-center text-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-xl shadow-emerald-500/30 mb-3 flex items-center justify-center">
                {imageObj.orginallogo || imageObj.logo ? (
                  <img
                    src={imageObj.orginallogo || imageObj.logo}
                    alt="Logo"
                    className="w-full h-full object-contain rounded-xl bg-slate-900 p-1.5"
                  />
                ) : (
                  <Store className="w-8 h-8 text-emerald-300" />
                )}
              </div>
              <h1 className="text-2xl font-bold text-white">Sisupalgarh Cooperative Store</h1>
              <p className="text-xs text-emerald-400 mt-1 font-medium">Billing & Administrative Access</p>
            </div>

            {/* Login Card Box */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">

              {/* Top Card Gradient Glow Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400" />

              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white tracking-tight">Sign In</h2>
                  {/* <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
                    Secure Portal
                  </span> */}
                </div>
                <p className="text-slate-400 text-sm mt-1">
                  Enter your assigned credentials to access the store billing console.
                </p>
              </div>

              {/* Role Context Selector Tabs */}
              {/* <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-950/80 border border-slate-800/80 mb-6">
                <button
                  type="button"
                  onClick={() => fillDemoCredentials('admin')}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === 'admin'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  Admin / Cashier
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoCredentials('staff')}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === 'staff'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  Delivery Agent
                </button>
              </div> */}

              {/* Main Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">

                {/* Email or Mobile Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Email address or Mobile
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                      {emailOrMobile.match(/^\d+$/) ? (
                        <Phone className="w-4 h-4" />
                      ) : (
                        <Mail className="w-4 h-4" />
                      )}
                    </div>
                    <input
                      type="text"
                      value={emailOrMobile}
                      onChange={(e) => setEmailOrMobile(e.target.value)}
                      placeholder="admin@sisupalgarh.com or 9876543210"
                      className="w-full pl-10 pr-4 py-3 bg-slate-950/70 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-xs text-emerald-400 hover:text-emerald-300 hover:underline font-medium transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={passwordVisible ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-11 py-3 bg-slate-950/70 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
                      title={passwordVisible ? "Hide password" : "Show password"}
                    >
                      {passwordVisible ? (
                        <EyeOff className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me Checkbox */}
                {/* <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-emerald-600 focus:ring-emerald-500/20 focus:ring-offset-slate-900 cursor-pointer accent-emerald-500"
                    />
                    <span className="text-xs text-slate-300">Keep me logged in on this terminal</span>
                  </label>
                </div> */}

                {/* Submit Action Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 active:scale-[0.99] text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-600/25 border border-emerald-400/20 flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <span>Login</span>
                      <ArrowRight className="w-4 h-4 text-emerald-200" />
                    </>
                  )}
                </button>
              </form>

              {/* Quick Fill / Demo Info Note */}
              <div className="mt-6 pt-5 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Need quick testing access? Select <strong>Admin</strong> or <strong>Staff</strong> tab above.</span>
                </p>
              </div>
            </div>

            {/* Bottom System Branding Footer */}
            <div className="text-center text-xs text-slate-400 space-y-1">
              <p className="flex items-center justify-center gap-1.5 text-slate-400">
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                <span>Samabaya Grocery POS Billing v2.5</span>
              </p>
              <p>Sisupalgarh Cooperative Society Ltd.</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;

