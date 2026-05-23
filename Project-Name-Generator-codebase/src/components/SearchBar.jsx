import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiCalendar, FiUsers, FiSearch } from 'react-icons/fi';

export default function SearchBar({ compact = false, initialValues = {} }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    destination: initialValues.destination || '',
    checkIn: initialValues.checkIn || '',
    checkOut: initialValues.checkOut || '',
    guests: initialValues.guests || 2,
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (form.destination) params.set('dest', form.destination);
    if (form.checkIn) params.set('in', form.checkIn);
    if (form.checkOut) params.set('out', form.checkOut);
    if (form.guests) params.set('guests', form.guests);
    navigate(`/hotels?${params.toString()}`);
  };

  const today = new Date().toISOString().split('T')[0];

  if (compact) {
    return (
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl p-3 shadow-luxury">
        <div className="flex-1 flex items-center gap-2 px-3">
          <FiMapPin className="text-wine shrink-0" size={18} />
          <input
            type="text"
            name="destination"
            value={form.destination}
            onChange={handleChange}
            placeholder="Where are you going?"
            className="flex-1 outline-none text-sm text-gray-700 placeholder-gray-400"
          />
        </div>
        <div className="flex items-center gap-2 px-3 border-l border-gray-200">
          <FiCalendar className="text-wine shrink-0" size={18} />
          <input
            type="date"
            name="checkIn"
            value={form.checkIn}
            min={today}
            onChange={handleChange}
            className="outline-none text-sm text-gray-700 w-32"
          />
        </div>
        <div className="flex items-center gap-2 px-3 border-l border-gray-200">
          <FiCalendar className="text-wine shrink-0" size={18} />
          <input
            type="date"
            name="checkOut"
            value={form.checkOut}
            min={form.checkIn || today}
            onChange={handleChange}
            className="outline-none text-sm text-gray-700 w-32"
          />
        </div>
        <button type="submit" className="btn-primary px-6 py-2.5 text-sm whitespace-nowrap flex items-center gap-2">
          <FiSearch size={16} /> Search
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 shadow-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5">
        {/* Destination */}
        <div className="group p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <FiMapPin size={12} className="text-wine" /> Destination
          </label>
          <input
            type="text"
            name="destination"
            value={form.destination}
            onChange={handleChange}
            placeholder="City, hotel or region"
            className="w-full outline-none text-sm font-medium text-gray-800 placeholder-gray-400 bg-transparent"
          />
        </div>

        {/* Check In */}
        <div className="group p-4 rounded-xl hover:bg-gray-50 transition-colors border-l border-gray-100">
          <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <FiCalendar size={12} className="text-wine" /> Check-in
          </label>
          <input
            type="date"
            name="checkIn"
            value={form.checkIn}
            min={today}
            onChange={handleChange}
            className="w-full outline-none text-sm font-medium text-gray-800 bg-transparent"
          />
        </div>

        {/* Check Out */}
        <div className="group p-4 rounded-xl hover:bg-gray-50 transition-colors border-l border-gray-100">
          <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            <FiCalendar size={12} className="text-wine" /> Check-out
          </label>
          <input
            type="date"
            name="checkOut"
            value={form.checkOut}
            min={form.checkIn || today}
            onChange={handleChange}
            className="w-full outline-none text-sm font-medium text-gray-800 bg-transparent"
          />
        </div>

        {/* Guests + Search */}
        <div className="flex items-center gap-2 p-2">
          <div className="flex-1 p-2 rounded-xl hover:bg-gray-50 transition-colors border-l border-gray-100 pl-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              <FiUsers size={12} className="text-wine" /> Guests
            </label>
            <select
              name="guests"
              value={form.guests}
              onChange={handleChange}
              className="w-full outline-none text-sm font-medium text-gray-800 bg-transparent"
            >
              {[1,2,3,4,5,6,7,8].map(n => (
                <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="btn-primary h-14 w-14 rounded-xl flex items-center justify-center p-0 shrink-0"
            aria-label="Search hotels"
          >
            <FiSearch size={20} />
          </button>
        </div>
      </div>
    </form>
  );
}
