import { useState } from 'react';
import { FiCheck, FiArrowRight, FiSend, FiTrendingUp, FiShield, FiUsers, FiStar } from 'react-icons/fi';

const benefits = [
  { icon: <FiTrendingUp size={22} />, title: 'Grow Your Bookings', desc: 'Reach millions of travelers actively searching for hotels across Africa and beyond.', color: 'text-blue-500 bg-blue-50' },
  { icon: <FiUsers size={22} />, title: 'Dedicated Support', desc: 'Every partner gets a dedicated account manager and 24/7 technical assistance.', color: 'text-green-500 bg-green-50' },
  { icon: <FiShield size={22} />, title: 'Secure Payments', desc: 'Receive payouts securely via Mobile Money, bank transfer, or Paystack.', color: 'text-purple-500 bg-purple-50' },
  { icon: <FiStar size={22} />, title: 'Marketing Tools', desc: 'Access our promotional tools, featured listings, and SEO-optimized profiles.', color: 'text-wine bg-wine/10' },
];

const steps = [
  { step: '01', title: 'Register Your Hotel', desc: 'Fill out the partner application form with your hotel details and documentation.' },
  { step: '02', title: 'Verification & Approval', desc: 'Our team reviews your application within 48 hours and verifies your property.' },
  { step: '03', title: 'Set Up Your Profile', desc: 'Add photos, descriptions, room types, pricing, and availability to your listing.' },
  { step: '04', title: 'Start Receiving Bookings', desc: 'Go live and start receiving guests from day one with real-time booking management.' },
];

const partnerTypes = ['Independent Hotel', 'Hotel Chain', 'Boutique Hotel', 'Resort', 'Lodge / Safari Camp', 'Guesthouse', 'Serviced Apartment', 'Other'];

export default function PartnerPage() {
  const [form, setForm] = useState({
    hotelName: '', ownerName: '', email: '', phone: '', website: '',
    location: '', city: '', country: '', rooms: '', type: '',
    stars: '', description: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-dark pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1455587734955-081b22074882?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-wine/10 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <span className="inline-block px-4 py-1.5 bg-wine/20 border border-wine/30 rounded-full text-wine-light text-sm font-medium mb-5">
            Partner Program
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            List Your Hotel on <span className="text-gradient bg-gradient-to-r from-wine-light to-red-300 bg-clip-text text-transparent">Jaco</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            Join over 1,000 hotel partners reaching millions of travelers across Africa. Zero setup fees. Real-time management. Unlimited growth.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#register" className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
              Apply Now <FiArrowRight size={18} />
            </a>
            <a href="#how-it-works" className="btn-outline text-lg px-8 py-4">
              How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-wine py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: '1,000+', label: 'Partner Hotels' },
              { value: '500K+', label: 'Annual Bookings' },
              { value: '$2M+', label: 'Partner Revenue' },
              { value: '50+', label: 'Countries Covered' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-display text-3xl font-bold mb-1">{value}</div>
                <div className="text-white/70 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Why Partner with Jaco?</h2>
            <p className="section-subtitle mx-auto text-center">Everything you need to grow your hotel business online</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(({ icon, title, desc, color }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-card">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>{icon}</div>
                <h3 className="font-semibold text-dark text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-white rounded-2xl p-6 shadow-card">
            <h3 className="font-semibold text-dark mb-4 text-center">What's Included in Your Partner Plan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                'Unlimited room listings',
                'Real-time availability calendar',
                'Custom pricing & seasonal rates',
                'Guest review management',
                'Analytics & booking reports',
                'Featured listing opportunities',
                'Multi-currency payouts',
                'Direct messaging with guests',
                'Mobile-optimized hotel profile',
                'SEO-optimized listing page',
                'Social media integration',
                'Dedicated account manager',
              ].map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <FiCheck size={10} className="text-green-600" />
                  </div>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">How It Works</h2>
            <p className="section-subtitle mx-auto text-center">Get your hotel listed in 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ step, title, desc }, i) => (
              <div key={step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 z-0" />
                )}
                <div className="relative z-10 w-16 h-16 bg-wine rounded-2xl flex items-center justify-center text-white font-bold text-xl font-display mx-auto mb-4 shadow-luxury">
                  {step}
                </div>
                <h3 className="font-semibold text-dark mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title mx-auto">Apply to Become a Partner</h2>
            <p className="section-subtitle mx-auto text-center">Fill in your hotel details and we'll review your application within 48 hours</p>
          </div>

          {submitted ? (
            <div className="bg-white rounded-3xl shadow-luxury p-10 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <FiCheck size={40} className="text-green-500" />
              </div>
              <h3 className="font-display text-2xl font-bold text-dark mb-3">Application Submitted!</h3>
              <p className="text-gray-500 mb-6 max-w-md mx-auto">
                Thank you for applying to become a Jaco Hotels partner. Our team will review your application and contact you within <strong>48 hours</strong>.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 text-left mb-6">
                <p className="text-sm font-semibold text-dark mb-1">What happens next:</p>
                <div className="space-y-2 mt-3">
                  {['Our team reviews your application', 'We may contact you for additional info', 'Account setup & onboarding call', 'Your hotel goes live on Jaco!'].map((s, i) => (
                    <div key={s} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-5 h-5 bg-wine/10 rounded-full flex items-center justify-center text-xs text-wine font-bold">{i + 1}</div>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => setSubmitted(false)} className="btn-secondary">Submit Another Application</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-card p-6 sm:p-8 space-y-6">
              {/* Hotel Info */}
              <div>
                <h3 className="font-semibold text-dark text-lg mb-4 pb-2 border-b border-gray-100">Hotel Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Hotel Name *</label>
                    <input required name="hotelName" value={form.hotelName} onChange={handleChange} className="input-field" placeholder="e.g. The Grand Palace Hotel" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Hotel Type *</label>
                    <select required name="type" value={form.type} onChange={handleChange} className="input-field">
                      <option value="">Select type</option>
                      {partnerTypes.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Star Rating</label>
                    <select name="stars" value={form.stars} onChange={handleChange} className="input-field">
                      <option value="">Select stars</option>
                      {[1,2,3,4,5].map(s => <option key={s} value={s}>{s} Star{s > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">City *</label>
                    <input required name="city" value={form.city} onChange={handleChange} className="input-field" placeholder="Accra" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Country *</label>
                    <input required name="country" value={form.country} onChange={handleChange} className="input-field" placeholder="Ghana" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Number of Rooms</label>
                    <input type="number" name="rooms" value={form.rooms} onChange={handleChange} className="input-field" placeholder="e.g. 50" min="1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Website (Optional)</label>
                    <input type="url" name="website" value={form.website} onChange={handleChange} className="input-field" placeholder="https://yourhotel.com" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Hotel Description</label>
                    <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="Brief description of your hotel, unique selling points..." />
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="font-semibold text-dark text-lg mb-4 pb-2 border-b border-gray-100">Contact Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Your Full Name *</label>
                    <input required name="ownerName" value={form.ownerName} onChange={handleChange} className="input-field" placeholder="Hotel Owner / Manager" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Email Address *</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange} className="input-field" placeholder="you@yourhotel.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone Number *</label>
                    <input required type="tel" name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+233 20 000 0000" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Additional Message</label>
                    <input name="message" value={form.message} onChange={handleChange} className="input-field" placeholder="Anything else you'd like us to know?" />
                  </div>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base">
                {loading ? (
                  <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting Application...</>
                ) : (
                  <><FiSend size={18} /> Submit Partner Application</>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Testimonials from partners */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mx-auto mb-8">What Our Partners Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Hotel Kempinski', location: 'Accra', quote: 'Jaco has doubled our online bookings within 3 months. The platform is incredibly easy to manage.', initial: 'K' },
              { name: 'Zanzibar Beach Resort', location: 'Tanzania', quote: 'The best decision we made was listing on Jaco. Our international guest numbers have grown by 60%.', initial: 'Z' },
              { name: 'Nairobi Skyline Hotel', location: 'Kenya', quote: 'Professional platform, great support team, and consistent quality bookings. Highly recommended!', initial: 'N' },
            ].map(({ name, location, quote, initial }) => (
              <div key={name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-wine rounded-full flex items-center justify-center text-white font-bold">{initial}</div>
                  <div>
                    <p className="font-semibold text-dark text-sm">{name}</p>
                    <p className="text-gray-400 text-xs">{location}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm italic">"{quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
