import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiYoutube, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-wine rounded-lg flex items-center justify-center font-bold text-white text-xl">
                J
              </div>
              <span className="font-display font-bold text-2xl">
                Jaco<span className="text-wine-light">Hotels</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Africa's premier hotel booking platform. Discover, compare and book the finest hotels across the continent with confidence.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: <FiFacebook size={18} />, href: '#', label: 'Facebook' },
                { icon: <FiTwitter size={18} />, href: '#', label: 'Twitter' },
                { icon: <FiInstagram size={18} />, href: '#', label: 'Instagram' },
                { icon: <FiLinkedin size={18} />, href: '#', label: 'LinkedIn' },
                { icon: <FiYoutube size={18} />, href: '#', label: 'YouTube' },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-gray-300 hover:bg-wine hover:text-white transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Find Hotels', to: '/hotels' },
                { label: 'Special Deals', to: '/hotels?offers=true' },
                { label: 'Become a Partner', to: '/partner' },
                { label: 'About Jaco', to: '/about' },
                { label: 'Careers', to: '/about' },
                { label: 'Blog & Travel Tips', to: '/about' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="text-gray-400 text-sm hover:text-wine-light transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-white mb-5">Support</h3>
            <ul className="space-y-3">
              {[
                'Help Center',
                'Booking Guide',
                'Cancellation Policy',
                'Privacy Policy',
                'Terms of Service',
                'Cookie Policy',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 text-sm hover:text-wine-light transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-5">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-wine-light mt-0.5 shrink-0" size={16} />
                <span className="text-gray-400 text-sm">Jaco Group HQ,<br />Independence Avenue, Accra,<br />Ghana</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-wine-light shrink-0" size={16} />
                <a href="tel:+233200000000" className="text-gray-400 text-sm hover:text-wine-light transition-colors">
                  +233 20 000 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-wine-light shrink-0" size={16} />
                <a href="mailto:info@jacohotels.com" className="text-gray-400 text-sm hover:text-wine-light transition-colors">
                  info@jacohotels.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-green-400 shrink-0" size={16} />
                <a href="https://wa.me/233200000000" className="text-gray-400 text-sm hover:text-green-400 transition-colors">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>

            {/* Payment badges */}
            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-3">Secure Payment Methods</p>
              <div className="flex flex-wrap gap-2">
                {['Visa', 'Mastercard', 'Paystack', 'Mobile Money'].map((m) => (
                  <span key={m} className="px-2.5 py-1 bg-white/10 rounded text-xs text-gray-300 font-medium">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            &copy; {year} Jaco Group. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Built with care for African hospitality
          </p>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/233200000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={28} className="text-white" />
      </a>
    </footer>
  );
}
