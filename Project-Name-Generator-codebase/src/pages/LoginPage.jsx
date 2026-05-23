import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  const demoLogin = async (email) => {
    setForm({ email, password: 'demo123' });
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    login(email, 'demo123');
    setLoading(false);
    navigate(email === 'admin@jaco.com' ? '/admin' : '/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left side */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=90"
          alt="Luxury Hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark/80 to-wine/50 flex flex-col justify-end p-12">
          <Link to="/" className="flex items-center gap-2 mb-auto">
            <div className="w-10 h-10 bg-wine rounded-lg flex items-center justify-center font-bold text-white text-xl">J</div>
            <span className="font-display font-bold text-2xl text-white">JacoHotels</span>
          </Link>
          <div>
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Your next adventure awaits
            </h2>
            <p className="text-white/70 text-lg">
              Sign in to access exclusive deals, manage bookings, and unlock member-only rates at over 10,000 hotels across Africa.
            </p>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Logo mobile */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-wine rounded-lg flex items-center justify-center font-bold text-white text-lg">J</div>
            <span className="font-display font-bold text-xl text-dark">Jaco<span className="text-wine">Hotels</span></span>
          </Link>

          <h1 className="font-display text-3xl font-bold text-dark mb-2">Welcome back</h1>
          <p className="text-gray-500 mb-8">Sign in to your Jaco account</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  className="input-field pl-10"
                  placeholder="you@email.com"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-sm font-medium text-gray-700">Password</label>
                <a href="#" className="text-sm text-wine hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  required
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  className="input-field pl-10 pr-10"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
              ) : (
                <>Sign In <FiArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="my-6 relative flex items-center">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="px-4 text-gray-400 text-sm">or try demo</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => demoLogin('user@jaco.com')} className="btn-secondary py-2.5 text-sm">
              Demo User
            </button>
            <button onClick={() => demoLogin('admin@jaco.com')} className="bg-dark text-white border-2 border-dark px-6 py-2.5 rounded-lg font-semibold hover:bg-dark/90 transition-all text-sm">
              Demo Admin
            </button>
          </div>

          <p className="text-center text-gray-500 text-sm mt-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-wine font-semibold hover:underline">Sign up for free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
