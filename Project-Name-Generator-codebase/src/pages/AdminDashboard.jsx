import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  FiHome, FiGrid, FiCalendar, FiUsers, FiDollarSign,
  FiTrendingUp, FiSettings, FiBell, FiSearch, FiPlus,
  FiEdit2, FiTrash2, FiEye, FiStar, FiChevronRight,
  FiBarChart2, FiMapPin, FiCheck, FiX
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { hotels } from '../data/hotels';

const stats = [
  { label: 'Total Bookings', value: '1,284', change: '+12%', icon: <FiCalendar size={20} />, color: 'bg-blue-50 text-blue-600' },
  { label: 'Revenue (Month)', value: '$84,320', change: '+18%', icon: <FiDollarSign size={20} />, color: 'bg-green-50 text-green-600' },
  { label: 'Active Hotels', value: '47', change: '+3', icon: <FiGrid size={20} />, color: 'bg-purple-50 text-purple-600' },
  { label: 'New Users', value: '342', change: '+8%', icon: <FiUsers size={20} />, color: 'bg-wine/10 text-wine' },
];

const recentBookings = [
  { id: '#JCH001', guest: 'Kwame Mensah', hotel: 'The Grand Jaco Palace', room: 'Deluxe Room', dates: 'Jun 10–13', amount: 840, status: 'confirmed' },
  { id: '#JCH002', guest: 'Fatima Al-Hassan', hotel: 'Jaco Beachfront Resort', room: 'Ocean View Room', dates: 'Jun 15–18', amount: 780, status: 'pending' },
  { id: '#JCH003', guest: 'Chukwuemeka Obi', hotel: 'Jaco City Business Hotel', room: 'Business Room', dates: 'Jun 9–11', amount: 440, status: 'confirmed' },
  { id: '#JCH004', guest: 'Amara Diallo', hotel: 'Jaco Nairobi Skyline', room: 'Skyline Suite', dates: 'Jun 20–23', amount: 1200, status: 'confirmed' },
  { id: '#JCH005', guest: 'Sarah Mitchell', hotel: 'Jaco Marrakech Riad', room: 'Traditional Room', dates: 'Jun 25–28', amount: 930, status: 'cancelled' },
];

const tabs = ['Overview', 'Bookings', 'Hotels', 'Users', 'Settings'];

export default function AdminDashboard() {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('Overview');
  const [search, setSearch] = useState('');

  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  const statusBadge = (status) => {
    const map = {
      confirmed: 'bg-green-100 text-green-700',
      pending: 'bg-amber-100 text-amber-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    return <span className={`badge ${map[status] || 'bg-gray-100 text-gray-600'} capitalize`}>{status}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-dark text-white fixed top-0 left-0 h-full z-40">
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-wine rounded-lg flex items-center justify-center font-bold text-lg">J</div>
            <span className="font-display font-bold text-lg">Jaco<span className="text-wine-light">Admin</span></span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {[
            { label: 'Overview', icon: <FiHome size={18} /> },
            { label: 'Bookings', icon: <FiCalendar size={18} /> },
            { label: 'Hotels', icon: <FiGrid size={18} /> },
            { label: 'Users', icon: <FiUsers size={18} /> },
            { label: 'Settings', icon: <FiSettings size={18} /> },
          ].map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === label ? 'bg-wine text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-9 h-9 bg-wine rounded-full flex items-center justify-center font-bold text-sm">{user.avatar}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="font-semibold text-dark text-lg">{activeTab}</h1>
            <p className="text-gray-400 text-xs">Welcome back, {user.name.split(' ')[0]}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-gray-100 border-none rounded-xl pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-wine/20 w-48"
              />
            </div>
            <button className="relative p-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200">
              <FiBell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-wine rounded-full" />
            </button>
          </div>
        </header>

        {/* Mobile tab bar */}
        <div className="lg:hidden bg-white border-b border-gray-100 px-4 overflow-x-auto scrollbar-hide">
          <div className="flex gap-1 py-2 min-w-max">
            {tabs.map(t => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === t ? 'bg-wine text-white' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Overview */}
          {activeTab === 'Overview' && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {stats.map(({ label, value, change, icon, color }) => (
                  <div key={label} className="bg-white rounded-2xl p-5 shadow-card">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>{icon}</div>
                      <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">{change}</span>
                    </div>
                    <div className="font-bold text-2xl text-dark mb-0.5">{value}</div>
                    <div className="text-gray-500 text-sm">{label}</div>
                  </div>
                ))}
              </div>

              {/* Chart placeholder + Recent Bookings */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white rounded-2xl shadow-card p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-semibold text-dark">Revenue Overview</h2>
                    <select className="text-xs bg-gray-100 rounded-lg px-3 py-1.5 outline-none">
                      <option>Last 6 months</option>
                      <option>Last year</option>
                    </select>
                  </div>
                  {/* Simplified bar chart */}
                  <div className="flex items-end gap-2 h-40">
                    {[45, 62, 38, 75, 58, 84].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          style={{ height: `${h}%` }}
                          className={`w-full rounded-t-lg ${i === 5 ? 'bg-wine' : 'bg-wine/20'}`}
                        />
                        <span className="text-xs text-gray-400">{['Jan','Feb','Mar','Apr','May','Jun'][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-card p-5">
                  <h2 className="font-semibold text-dark mb-4">Top Hotels</h2>
                  <div className="space-y-4">
                    {hotels.slice(0, 4).map((h, i) => (
                      <div key={h.id} className="flex items-center gap-3">
                        <span className="text-gray-400 text-sm w-4">{i + 1}</span>
                        <img src={h.image} alt="" className="w-9 h-9 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-dark truncate">{h.name}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1"><FiStar size={10} className="text-amber-400" />{h.rating}</p>
                        </div>
                        <span className="text-xs font-semibold text-wine">${h.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Bookings */}
              <div className="bg-white rounded-2xl shadow-card p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-dark">Recent Bookings</h2>
                  <button onClick={() => setActiveTab('Bookings')} className="text-wine text-sm font-medium hover:underline flex items-center gap-1">
                    View all <FiChevronRight size={14} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-max">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left text-gray-400 font-medium pb-3 pr-4">Booking ID</th>
                        <th className="text-left text-gray-400 font-medium pb-3 pr-4">Guest</th>
                        <th className="text-left text-gray-400 font-medium pb-3 pr-4">Hotel</th>
                        <th className="text-left text-gray-400 font-medium pb-3 pr-4">Dates</th>
                        <th className="text-left text-gray-400 font-medium pb-3 pr-4">Amount</th>
                        <th className="text-left text-gray-400 font-medium pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map(b => (
                        <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                          <td className="py-3 pr-4 font-mono text-gray-500 text-xs">{b.id}</td>
                          <td className="py-3 pr-4 font-medium text-dark">{b.guest}</td>
                          <td className="py-3 pr-4 text-gray-600 truncate max-w-40">{b.hotel}</td>
                          <td className="py-3 pr-4 text-gray-500">{b.dates}</td>
                          <td className="py-3 pr-4 font-semibold text-dark">${b.amount}</td>
                          <td className="py-3">{statusBadge(b.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'Bookings' && (
            <div className="bg-white rounded-2xl shadow-card p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-dark">All Bookings</h2>
                <div className="flex items-center gap-2">
                  <select className="text-sm bg-gray-100 rounded-lg px-3 py-2 outline-none">
                    <option>All Status</option>
                    <option>Confirmed</option>
                    <option>Pending</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-max">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['Booking ID', 'Guest', 'Hotel', 'Room', 'Dates', 'Amount', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left text-gray-400 font-medium pb-3 pr-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map(b => (
                      <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="py-3 pr-4 font-mono text-xs text-gray-500">{b.id}</td>
                        <td className="py-3 pr-4 font-medium">{b.guest}</td>
                        <td className="py-3 pr-4 text-gray-600 max-w-32 truncate">{b.hotel}</td>
                        <td className="py-3 pr-4 text-gray-500">{b.room}</td>
                        <td className="py-3 pr-4 text-gray-500">{b.dates}</td>
                        <td className="py-3 pr-4 font-semibold">${b.amount}</td>
                        <td className="py-3 pr-4">{statusBadge(b.status)}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-1">
                            <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-wine"><FiEye size={14} /></button>
                            <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-wine"><FiEdit2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Hotels Tab */}
          {activeTab === 'Hotels' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div />
                <button className="btn-primary flex items-center gap-2 py-2.5 px-4 text-sm">
                  <FiPlus size={15} /> Add New Hotel
                </button>
              </div>
              <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-max">
                    <thead className="bg-gray-50">
                      <tr>
                        {['Hotel', 'Location', 'Type', 'Stars', 'Price', 'Rating', 'Actions'].map(h => (
                          <th key={h} className="text-left text-gray-500 font-medium py-3.5 px-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {hotels.map(h => (
                        <tr key={h.id} className="border-t border-gray-100 hover:bg-gray-50">
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img src={h.image} alt="" className="w-10 h-10 rounded-xl object-cover" />
                              <div>
                                <p className="font-medium text-dark">{h.name}</p>
                                {h.badge && <span className="badge-wine text-xs">{h.badge}</span>}
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-gray-500">
                            <div className="flex items-center gap-1"><FiMapPin size={12} />{h.location}</div>
                          </td>
                          <td className="py-3.5 px-4"><span className="badge bg-gray-100 text-gray-600 capitalize">{h.type}</span></td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-0.5">{Array.from({ length: h.stars }, (_, i) => <span key={i} className="text-amber-400 text-xs">★</span>)}</div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-wine">${h.price}</td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1"><FiStar size={12} className="text-amber-400" />{h.rating}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-wine"><FiEdit2 size={14} /></button>
                              <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500"><FiTrash2 size={14} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'Users' && (
            <div className="bg-white rounded-2xl shadow-card p-5">
              <h2 className="font-semibold text-dark mb-5">Registered Users</h2>
              <div className="space-y-3">
                {['Kwame Mensah', 'Fatima Al-Hassan', 'Chukwuemeka Obi', 'Amara Diallo', 'Grace Nakato'].map((name, i) => (
                  <div key={name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 bg-wine rounded-full flex items-center justify-center text-white font-bold shrink-0">
                      {name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-dark">{name}</p>
                      <p className="text-gray-400 text-sm">{name.toLowerCase().replace(' ', '.') + '@email.com'}</p>
                    </div>
                    <span className="badge bg-green-100 text-green-700">Active</span>
                    <span className="text-xs text-gray-400">{i + 1} booking{i !== 0 ? 's' : ''}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'Settings' && (
            <div className="max-w-2xl space-y-5">
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-semibold text-dark mb-5">Platform Settings</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Platform Name', value: 'Jaco Hotels' },
                    { label: 'Support Email', value: 'support@jacohotels.com' },
                    { label: 'Support Phone', value: '+233 20 000 0000' },
                    { label: 'Commission Rate (%)', value: '12' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">{label}</label>
                      <input defaultValue={value} className="input-field" />
                    </div>
                  ))}
                  <button className="btn-primary mt-2">Save Settings</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
