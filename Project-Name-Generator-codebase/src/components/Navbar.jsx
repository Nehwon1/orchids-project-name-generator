import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut, FiSettings, FiChevronDown } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Hotels', to: '/hotels' },
    { label: 'Destinations', to: '/hotels' },
    { label: 'Deals', to: '/hotels?offers=true' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const isTransparent = isHome && !scrolled;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isTransparent ? 'bg-transparent' : 'bg-white shadow-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white text-lg ${
              isTransparent ? 'bg-wine' : 'bg-wine'
            }`}>
              J
            </div>
            <div>
              <span className={`font-display font-bold text-xl ${isTransparent ? 'text-white' : 'text-dark'}`}>
                Jaco
              </span>
              <span className={`font-display font-bold text-xl ${isTransparent ? 'text-wine-light' : 'text-wine'}`}>
                Hotels
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`font-medium text-sm transition-colors hover:text-wine ${
                  isTransparent ? 'text-white/90' : 'text-gray-600'
                } ${location.pathname === link.to ? (isTransparent ? 'text-white' : 'text-wine') : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/partner"
              className={`text-sm font-medium px-4 py-2 rounded-lg border transition-all ${
                isTransparent
                  ? 'border-white/40 text-white hover:bg-white/10'
                  : 'border-wine/30 text-wine hover:bg-wine/5'
              }`}
            >
              List Your Hotel
            </Link>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isTransparent ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="w-7 h-7 bg-wine rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {user.avatar}
                  </div>
                  <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
                  <FiChevronDown size={14} />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-12 w-52 bg-white rounded-xl shadow-luxury border border-gray-100 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-semibold text-dark text-sm">{user.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
                    </div>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-wine">
                        <FiSettings size={15} /> Admin Dashboard
                      </Link>
                    )}
                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-wine">
                      <FiUser size={15} /> My Bookings
                    </Link>
                    <button
                      onClick={() => { logout(); navigate('/'); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    >
                      <FiLogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className={`text-sm font-medium transition-colors ${isTransparent ? 'text-white hover:text-white/80' : 'text-gray-700 hover:text-wine'}`}>
                  Sign In
                </Link>
                <Link to="/signup" className="btn-primary text-sm py-2.5 px-5">
                  Sign Up Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg ${isTransparent ? 'text-white' : 'text-gray-700'}`}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-wine font-medium"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <Link to="/partner" className="block px-4 py-3 rounded-lg text-wine font-medium hover:bg-wine/5">
                List Your Hotel
              </Link>
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                      Admin Dashboard
                    </Link>
                  )}
                  <Link to="/profile" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                    My Bookings
                  </Link>
                  <button
                    onClick={() => { logout(); navigate('/'); }}
                    className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex gap-2 px-4">
                  <Link to="/login" className="flex-1 text-center btn-secondary py-2.5 text-sm">Sign In</Link>
                  <Link to="/signup" className="flex-1 text-center btn-primary py-2.5 text-sm">Sign Up</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
