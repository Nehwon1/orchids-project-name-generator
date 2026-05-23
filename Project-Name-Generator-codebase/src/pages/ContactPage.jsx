import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiCheck } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-dark pt-32 pb-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wine/10 to-transparent" />
        <div className="max-w-2xl mx-auto px-4 relative">
          <span className="badge-wine mb-4 inline-block">Contact Us</span>
          <h1 className="font-display text-4xl font-bold text-white mb-4">
            We're Here to Help
          </h1>
          <p className="text-gray-400 text-lg">
            Have a question, need support, or want to partner with us? Our team is ready to assist.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-5">
            {/* Info cards */}
            {[
              {
                icon: <FiPhone className="text-wine" size={22} />,
                title: 'Phone',
                lines: ['+233 20 000 0000', '+234 800 000 0000'],
                bg: 'bg-wine/5',
              },
              {
                icon: <FiMail className="text-wine" size={22} />,
                title: 'Email',
                lines: ['info@jacohotels.com', 'support@jacohotels.com'],
                bg: 'bg-wine/5',
              },
              {
                icon: <FiMapPin className="text-wine" size={22} />,
                title: 'Head Office',
                lines: ['Independence Avenue', 'Accra, Ghana, West Africa'],
                bg: 'bg-wine/5',
              },
              {
                icon: <FiClock className="text-wine" size={22} />,
                title: 'Support Hours',
                lines: ['Mon–Fri: 8am – 10pm GMT', 'Sat–Sun: 9am – 6pm GMT'],
                bg: 'bg-wine/5',
              },
            ].map(({ icon, title, lines, bg }) => (
              <div key={title} className={`${bg} rounded-2xl p-5 flex items-start gap-4`}>
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                  {icon}
                </div>
                <div>
                  <h3 className="font-semibold text-dark mb-1">{title}</h3>
                  {lines.map(l => <p key={l} className="text-gray-600 text-sm">{l}</p>)}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/233200000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white rounded-2xl p-5 transition-all group"
            >
              <FaWhatsapp size={28} />
              <div>
                <div className="font-semibold">Chat on WhatsApp</div>
                <div className="text-green-100 text-sm">Get instant support</div>
              </div>
              <FiSend size={16} className="ml-auto opacity-70 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Social */}
            <div className="bg-gray-50 rounded-2xl p-5">
              <h3 className="font-semibold text-dark mb-3">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { icon: <FaFacebook size={18} />, color: 'bg-blue-600', label: 'Facebook' },
                  { icon: <FaInstagram size={18} />, color: 'bg-gradient-to-br from-purple-500 to-pink-500', label: 'Instagram' },
                  { icon: <FaTwitter size={18} />, color: 'bg-sky-500', label: 'Twitter' },
                  { icon: <FaWhatsapp size={18} />, color: 'bg-green-500', label: 'WhatsApp' },
                ].map(({ icon, color, label }) => (
                  <a key={label} href="#" aria-label={label} className={`${color} text-white w-10 h-10 rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity`}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiCheck size={32} className="text-green-500" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-dark mb-2">Message Sent!</h3>
                  <p className="text-gray-500 mb-6">Thank you for reaching out. Our team will respond within 24 hours.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="btn-primary">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-dark mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1.5">Full Name *</label>
                        <input required name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Your name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1.5">Email Address *</label>
                        <input required type="email" name="email" value={form.email} onChange={handleChange} className="input-field" placeholder="your@email.com" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone Number</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+233 20 000 0000" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1.5">Subject *</label>
                        <select required name="subject" value={form.subject} onChange={handleChange} className="input-field">
                          <option value="">Select a subject</option>
                          <option>Booking Support</option>
                          <option>Hotel Partnership</option>
                          <option>Payment Issue</option>
                          <option>Account Help</option>
                          <option>General Enquiry</option>
                          <option>Media / Press</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">Your Message *</label>
                      <textarea
                        required
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={6}
                        className="input-field resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FiSend size={16} /> Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-6 bg-white rounded-2xl shadow-card overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center relative">
                <div className="absolute inset-0 opacity-30">
                  <svg width="100%" height="100%" viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#666" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>
                <div className="relative text-center">
                  <div className="w-10 h-10 bg-wine rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                    <FiMapPin size={20} className="text-white" />
                  </div>
                  <p className="text-gray-700 font-semibold">Jaco Hotels HQ</p>
                  <p className="text-gray-500 text-sm">Independence Avenue, Accra</p>
                  <a href="#" className="text-wine text-sm font-medium hover:underline mt-1 block">
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
