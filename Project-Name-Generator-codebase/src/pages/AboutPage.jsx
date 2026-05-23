import { Link } from 'react-router-dom';
import { FiAward, FiUsers, FiGlobe, FiTrendingUp, FiArrowRight, FiCheck } from 'react-icons/fi';

const team = [
  { name: 'Emmanuel Jaco', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', bio: '15+ years in hospitality and travel tech across Africa.' },
  { name: 'Abena Mensah', role: 'Chief Operating Officer', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b577?w=400&q=80', bio: 'Former VP at Marriott International, leading operations.' },
  { name: 'Kweku Asante', role: 'Head of Technology', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', bio: 'Building scalable platforms for the African travel market.' },
  { name: 'Fatima Ibrahim', role: 'Head of Partnerships', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80', bio: 'Growing our hotel partner network across 50+ countries.' },
];

const values = [
  { icon: '🌍', title: 'African First', desc: 'We are built for Africa, by Africans — celebrating the continent\'s diversity in every booking.' },
  { icon: '✨', title: 'Excellence', desc: 'We partner only with hotels that meet our rigorous quality standards.' },
  { icon: '🔒', title: 'Trust & Security', desc: 'Your data and payments are protected with enterprise-grade security.' },
  { icon: '💚', title: 'Community Impact', desc: 'We invest in local hospitality communities, creating jobs and opportunity.' },
];

const milestones = [
  { year: '2019', title: 'Jaco Group Founded', desc: 'Started in Accra, Ghana with a vision to transform African hotel bookings.' },
  { year: '2020', title: 'First 100 Hotels', desc: 'Grew to 100 partner hotels across Ghana and Nigeria within the first year.' },
  { year: '2021', title: 'East Africa Expansion', desc: 'Expanded into Kenya, Tanzania, and Uganda, reaching 500+ hotels.' },
  { year: '2022', title: '10,000 Bookings', desc: 'Achieved 10,000 successful bookings with a 98% customer satisfaction rate.' },
  { year: '2023', title: 'North Africa Launch', desc: 'Launched in Morocco, Egypt, and Tunisia, covering all major African regions.' },
  { year: '2025', title: '500K+ Happy Guests', desc: 'Over half a million travelers have chosen Jaco for their African adventures.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-dark pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1920&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dark/80" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <span className="inline-block px-4 py-1.5 bg-wine/20 border border-wine/30 rounded-full text-wine-light text-sm font-medium mb-5">
            Our Story
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
            Redefining African Hospitality
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Jaco Hotels was born from a simple belief: that every traveler deserves exceptional accommodation experiences,
            and every great African hotel deserves to be discovered. We bridge that gap every single day.
          </p>
        </div>
      </section>

      {/* Mission Stats */}
      <section className="py-16 bg-wine">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: '10,000+', label: 'Partner Hotels', icon: <FiGlobe size={24} /> },
              { value: '500K+', label: 'Happy Guests', icon: <FiUsers size={24} /> },
              { value: '50+', label: 'Countries', icon: <FiTrendingUp size={24} /> },
              { value: '4.9/5', label: 'Average Rating', icon: <FiAward size={24} /> },
            ].map(({ value, label, icon }) => (
              <div key={label}>
                <div className="flex justify-center mb-2 opacity-80">{icon}</div>
                <div className="font-display text-3xl font-bold mb-1">{value}</div>
                <div className="text-white/70 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="badge-wine mb-4 inline-block">Our Mission</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-dark mb-5">
                Making Africa's Finest Hotels Accessible to Everyone
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                We started Jaco Hotels because we saw a gap: incredible hotels across Africa that were difficult to discover and book.
                Travelers were missing out on world-class experiences, and hotels were struggling to reach the guests they deserved.
              </p>
              <p className="text-gray-600 leading-relaxed mb-7">
                Today, we're proud to be Africa's most trusted hotel booking platform — connecting millions of travelers with thousands
                of verified, premium properties across the continent and beyond.
              </p>
              <div className="space-y-3">
                {['Verified hotel partners only', 'Best price guarantee', 'Real guest reviews', 'Instant booking confirmation'].map(f => (
                  <div key={f} className="flex items-center gap-2 text-gray-700">
                    <div className="w-5 h-5 bg-wine/10 rounded-full flex items-center justify-center">
                      <FiCheck size={11} className="text-wine" />
                    </div>
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                alt="Luxury Hotel"
                className="w-full rounded-3xl shadow-luxury object-cover h-96"
              />
              <div className="absolute -bottom-4 -left-4 bg-wine text-white p-4 rounded-2xl shadow-xl">
                <div className="font-display text-2xl font-bold">6 years</div>
                <div className="text-white/80 text-sm">of excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">What We Stand For</h2>
            <p className="section-subtitle mx-auto text-center">The values that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-card text-center">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-semibold text-dark text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Our Journey</h2>
            <p className="section-subtitle mx-auto text-center">From a small startup to Africa's leading hotel platform</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  <div className="flex-1 hidden sm:block" />
                  <div className="absolute left-8 sm:left-1/2 -translate-x-1/2 w-4 h-4 bg-wine rounded-full border-4 border-white shadow-md z-10" />
                  <div className={`flex-1 pl-16 sm:pl-0 ${i % 2 === 0 ? 'sm:text-left sm:pr-8' : 'sm:text-right sm:pl-8'}`}>
                    <div className="bg-gray-50 rounded-2xl p-4 inline-block text-left">
                      <span className="badge-wine mb-1 inline-block">{m.year}</span>
                      <h3 className="font-semibold text-dark mb-1">{m.title}</h3>
                      <p className="text-gray-500 text-sm">{m.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Meet Our Team</h2>
            <p className="section-subtitle mx-auto text-center">The passionate people behind Jaco Hotels</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, role, image, bio }) => (
              <div key={name} className="bg-white rounded-2xl overflow-hidden shadow-card group">
                <div className="h-56 overflow-hidden">
                  <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-dark">{name}</h3>
                  <p className="text-wine text-sm font-medium mb-2">{role}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dark text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-white mb-4">Ready to Explore Africa?</h2>
          <p className="text-gray-400 mb-8">Discover thousands of premium hotels waiting to host you.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/hotels" className="btn-primary flex items-center gap-2">
              Browse Hotels <FiArrowRight size={16} />
            </Link>
            <Link to="/partner" className="btn-outline">
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
