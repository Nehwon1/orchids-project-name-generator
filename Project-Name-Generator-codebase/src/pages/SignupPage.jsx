import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheck } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const perks = [
  'Exclusive member-only rates',
  'Instant booking confirmation',
  'Free cancellation on select hotels',
  'Loyalty points on every booking',
];

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (!agreed) return setError('Please accept the Terms of Service to continue.');
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const result = signup(form.name, form.email, form.password);
    setLoading(false);
    if (result.success) navigate('/');
    else setError(result.error);
  };

  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
  const strengthColors = ['', 'bg-red-400', 'bg-amber-400', 'bg-green-400'];
  const strengthLabels = ['', 'Weak', 'Fair', 'Strong'];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left side */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=90"
          alt="Beach Resort"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark/80 to-wine/50 flex flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-wine rounded-lg flex items-center justify-center font-bold text-white text-xl">J</div>
            <span className="font-display font-bold text-2xl text-white">JacoHotels</span>
          </Link>
          <div>
            <h2 className="font-display text-3xl font-bold text-white mb-5">
              Join 500,000+ happy travelers
            </h2>
            <div className="space-y-3">
              {perks.map(p => (
                <div key={p} className="flex items-center gap-3 text-white/80">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <FiCheck size={12} />
                  </div>
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-wine rounded-lg flex items-center justify-center font-bold text-white text-lg">J</div>
            <span className="font-display font-bold text-xl text-dark">Jaco<span className="text-wine">Hotels</span></span>
          </Link>

          <h1 className="font-display text-3xl font-bold text-dark mb-2">Create your account</h1>
          <p className="text-gray-500 mb-8">Start booking Africa's finest hotels today</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input required name="name" value={form.name} onChange={handleChange} className="input-field pl-10" placeholder="John Mensah" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input required type="email" name="email" value={form.email} onChange={handleChange} className="input-field pl-10" placeholder="you@email.com" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  required name="password" type={showPw ? 'text' : 'password'}
                  value={form.password} onChange={handleChange}
                  className="input-field pl-10 pr-10" placeholder="Min. 6 characters"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {form.password.length > 0 && (
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex gap-1 flex-1">
                    {[1, 2, 3].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full ${i <= strength ? strengthColors[strength] : 'bg-gray-200'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">{strengthLabels[strength]}</span>
                </div>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Confirm Password</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  required name="confirm" type="password"
                  value={form.confirm} onChange={handleChange}
                  className={`input-field pl-10 ${form.confirm && form.confirm !== form.password ? 'border-red-300 focus:border-red-400' : ''}`}
                  placeholder="Re-enter password"
                />
                {form.confirm && form.confirm === form.password && (
                  <FiCheck className="absolute right-3.5 top-1/2 -translate-y-1/2 text-green-500" size={16} />
                )}
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer group">
              <div
                onClick={() => setAgreed(!agreed)}
                className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all ${agreed ? 'bg-wine border-wine' : 'border-gray-300 group-hover:border-wine/50'}`}
              >
                {agreed && <FiCheck size={11} className="text-white" />}
              </div>
              <span className="text-sm text-gray-600">
                I agree to Jaco Hotels'{' '}
                <a href="#" className="text-wine hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-wine hover:underline">Privacy Policy</a>
              </span>
            </label>

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</>
              ) : (
                <>Create Account <FiArrowRight size={16} /></>
              )}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-wine font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
