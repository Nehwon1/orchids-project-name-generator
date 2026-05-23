import { Link } from 'react-router-dom';
import { FiShield, FiAward, FiHeadphones, FiTrendingUp, FiArrowRight, FiStar, FiCheck } from 'react-icons/fi';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import { hotels, destinations, testimonials, offers } from '../data/hotels';

const featuredHotels = hotels.filter(h => h.featured);

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-lg ${i < rating ? 'text-amber-400' : 'text-gray-300'}`}>★</span>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=90"
            alt="Luxury Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-dark/90 via-dark/70 to-wine/40" />
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-1/4 right-10 w-72 h-72 bg-wine/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-wine/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-wine/20 border border-wine/30 rounded-full text-white text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 bg-wine-light rounded-full animate-pulse" />
              Africa's #1 Luxury Hotel Booking Platform
            </span>
          </div>

          {/* Headline */}
          <div className="text-center mb-10">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Discover Your
              <span className="block text-gradient bg-gradient-to-r from-wine-light via-red-300 to-wine-light bg-clip-text text-transparent">
                Perfect Stay
              </span>
            </h1>
            <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Book from over 10,000 premium hotels across Africa and beyond. Exclusive rates, instant confirmation, and unforgettable experiences.
            </p>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap justify-center gap-8 mb-10">
            {[
              { value: '10,000+', label: 'Hotels Listed' },
              { value: '50+', label: 'Countries' },
              { value: '500K+', label: 'Happy Guests' },
              { value: '4.9★', label: 'Average Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-white font-bold text-2xl font-display">{value}</div>
                <div className="text-white/60 text-sm">{label}</div>
              </div>
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto animate-slide-up">
            <SearchBar />
          </div>

          {/* Popular destinations chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            <span className="text-white/60 text-sm mr-2">Popular:</span>
            {['Accra', 'Lagos', 'Nairobi', 'Cape Town', 'Marrakech', 'Zanzibar'].map(city => (
              <Link
                key={city}
                to={`/hotels?dest=${city}`}
                className="px-3 py-1 glass rounded-full text-white/80 text-sm hover:bg-white/20 hover:text-white transition-all"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-float">
          <span className="text-white/50 text-xs">Scroll to explore</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-transparent rounded-full" />
        </div>
      </section>

      {/* Featured Hotels Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="badge-wine mb-3">Featured Properties</span>
              <h2 className="section-title">Handpicked Luxury Hotels</h2>
              <p className="section-subtitle">Discover our most acclaimed properties, curated for exceptional experiences</p>
            </div>
            <Link to="/hotels" className="hidden md:flex items-center gap-2 text-wine font-semibold hover:gap-3 transition-all">
              View All Hotels <FiArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredHotels.map(hotel => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link to="/hotels" className="btn-primary inline-flex items-center gap-2">
              View All Hotels <FiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge-wine mb-3">Top Destinations</span>
            <h2 className="section-title mx-auto">Explore Africa's Finest</h2>
            <p className="section-subtitle mx-auto text-center">From vibrant city hubs to serene coastal escapes — Africa awaits</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((dest) => (
              <Link
                key={dest.name}
                to={`/hotels?dest=${dest.name}`}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] block"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-semibold text-sm">{dest.name}</p>
                  <p className="text-white/70 text-xs">{dest.hotels} hotels</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Book With Jaco */}
      <section className="py-20 bg-dark text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-wine rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-wine rounded-full -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 bg-wine/20 border border-wine/30 rounded-full text-wine-light text-sm font-medium mb-4">
              Why Choose Jaco
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              The Smarter Way to Book Hotels
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We've built the platform you deserve — secure, transparent, and designed around your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <FiShield size={28} />,
                title: "Secure Booking",
                desc: "End-to-end encrypted transactions and trusted payment gateways. Your data is always safe with us.",
                color: "bg-blue-500/10 border-blue-500/20",
                iconColor: "text-blue-400"
              },
              {
                icon: <FiAward size={28} />,
                title: "Best Price Guarantee",
                desc: "Found a lower price? We'll match it. Get the best rates on every booking, guaranteed.",
                color: "bg-amber-500/10 border-amber-500/20",
                iconColor: "text-amber-400"
              },
              {
                icon: <FiHeadphones size={28} />,
                title: "24/7 Expert Support",
                desc: "Our hospitality experts are available around the clock to assist with any queries or issues.",
                color: "bg-green-500/10 border-green-500/20",
                iconColor: "text-green-400"
              },
              {
                icon: <FiTrendingUp size={28} />,
                title: "Exclusive Deals",
                desc: "Access member-only rates and flash deals that aren't available anywhere else online.",
                color: "bg-wine/10 border-wine/20",
                iconColor: "text-wine-light"
              },
            ].map(({ icon, title, desc, color, iconColor }) => (
              <div key={title} className={`p-6 rounded-2xl border ${color} hover:border-opacity-50 transition-all group`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color} ${iconColor}`}>
                  {icon}
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10">
            {[
              { value: '10,000+', label: 'Hotels Worldwide' },
              { value: '500K+', label: 'Bookings Made' },
              { value: '98%', label: 'Satisfaction Rate' },
              { value: '50+', label: 'Countries Covered' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-display text-3xl font-bold text-wine-light mb-1">{value}</div>
                <div className="text-gray-400 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge-wine mb-3">Limited Time</span>
            <h2 className="section-title mx-auto">Exclusive Deals & Offers</h2>
            <p className="section-subtitle mx-auto text-center">Save big on your next stay with our handpicked promotions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offers.map(offer => (
              <div key={offer.id} className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-card hover:shadow-luxury transition-all">
                <img src={offer.image} alt={offer.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className={`absolute inset-0 bg-gradient-to-t ${offer.color} opacity-90`} />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-2xl font-bold">
                      {offer.discount} OFF
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold mb-1">{offer.title}</h3>
                  <p className="text-white/80 text-sm mb-3">{offer.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg font-mono text-sm font-bold">
                      {offer.code}
                    </span>
                    <span className="text-white/60 text-xs">Valid: {offer.validUntil}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge-wine mb-3">Guest Reviews</span>
            <h2 className="section-title mx-auto">What Our Guests Say</h2>
            <p className="section-subtitle mx-auto text-center">Real experiences from real travelers who booked through Jaco</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="bg-gray-50 rounded-2xl p-7 hover:shadow-card transition-all border border-gray-100">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-wine rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-dark">{t.name}</div>
                    <div className="text-gray-500 text-sm">{t.role} · {t.location}</div>
                    <StarRating rating={t.rating} />
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed italic">"{t.comment}"</p>
                <p className="text-gray-400 text-xs mt-3">{t.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="py-20 bg-gradient-to-br from-wine-deeper via-wine to-wine-light relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute border border-white rounded-full" style={{
              width: `${(i + 1) * 120}px`,
              height: `${(i + 1) * 120}px`,
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
            }} />
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium mb-6">
            <FiAward size={14} /> Partner Program
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            List Your Hotel on Jaco
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join over 1,000 hotel partners across Africa reaching millions of travelers. Grow your bookings, manage availability, and build your brand.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['Zero setup fees', 'Real-time booking management', 'Dedicated account manager', 'Marketing support'].map(f => (
              <span key={f} className="flex items-center gap-1.5 text-white/90 text-sm bg-white/15 px-4 py-2 rounded-full">
                <FiCheck size={13} /> {f}
              </span>
            ))}
          </div>
          <Link to="/partner" className="inline-flex items-center gap-2 bg-white text-wine px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-2xl hover:shadow-white/20">
            Become a Partner Hotel <FiArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-dark">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl font-bold text-white mb-3">
            Get Exclusive Travel Deals
          </h2>
          <p className="text-gray-400 mb-6">Subscribe and be the first to know about flash sales and special offers.</p>
          <form className="flex gap-2 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-wine-light text-sm"
            />
            <button type="submit" className="btn-primary px-5 py-3 text-sm whitespace-nowrap">
              Subscribe
            </button>
          </form>
          <p className="text-gray-600 text-xs mt-3">No spam. Unsubscribe at any time.</p>
        </div>
      </section>
    </div>
  );
}
