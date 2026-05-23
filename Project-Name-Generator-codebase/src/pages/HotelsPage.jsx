import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiGrid, FiList, FiSearch, FiX, FiChevronDown, FiSliders } from 'react-icons/fi';
import HotelCard from '../components/HotelCard';
import SearchBar from '../components/SearchBar';
import { hotels } from '../data/hotels';

const amenitiesList = ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Bar', 'Parking', 'Beach Access', 'Room Service'];
const hotelTypes = ['All Types', 'luxury', 'resort', 'business', 'boutique', 'lodge'];

export default function HotelsPage() {
  const [searchParams] = useSearchParams();
  const [view, setView] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 1000,
    stars: [],
    amenities: [],
    type: 'All Types',
    sortBy: 'featured',
  });

  const destination = searchParams.get('dest') || '';

  const filtered = useMemo(() => {
    let result = [...hotels];

    if (destination) {
      result = result.filter(h =>
        h.location.toLowerCase().includes(destination.toLowerCase()) ||
        h.city.toLowerCase().includes(destination.toLowerCase()) ||
        h.country.toLowerCase().includes(destination.toLowerCase())
      );
    }

    result = result.filter(h => h.price >= filters.priceMin && h.price <= filters.priceMax);

    if (filters.stars.length > 0) {
      result = result.filter(h => filters.stars.includes(h.stars));
    }

    if (filters.amenities.length > 0) {
      result = result.filter(h => filters.amenities.every(a => h.amenities.includes(a)));
    }

    if (filters.type !== 'All Types') {
      result = result.filter(h => h.type === filters.type);
    }

    switch (filters.sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'featured': result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }

    return result;
  }, [destination, filters]);

  const toggleStar = (s) => {
    setFilters(prev => ({
      ...prev,
      stars: prev.stars.includes(s) ? prev.stars.filter(x => x !== s) : [...prev.stars, s]
    }));
  };

  const toggleAmenity = (a) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(a) ? prev.amenities.filter(x => x !== a) : [...prev.amenities, a]
    }));
  };

  const resetFilters = () => {
    setFilters({ priceMin: 0, priceMax: 1000, stars: [], amenities: [], type: 'All Types', sortBy: 'featured' });
  };

  const hasActiveFilters = filters.stars.length > 0 || filters.amenities.length > 0 || filters.type !== 'All Types' || filters.priceMax < 1000;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-dark pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">
              {destination ? `Hotels in ${destination}` : 'All Hotels'}
            </h1>
            <p className="text-gray-400 text-sm">
              {filtered.length} properties found {destination && `in ${destination}`}
            </p>
          </div>
          <SearchBar compact initialValues={{ destination }} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-72 shrink-0`}>
            <div className="bg-white rounded-2xl shadow-card p-5 sticky top-24">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-dark flex items-center gap-2">
                  <FiSliders size={16} /> Filters
                </h2>
                {hasActiveFilters && (
                  <button onClick={resetFilters} className="text-wine text-xs font-medium flex items-center gap-1 hover:underline">
                    <FiX size={12} /> Reset All
                  </button>
                )}
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Price Per Night</h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={0} max={1000} step={10}
                    value={filters.priceMax}
                    onChange={e => setFilters(prev => ({ ...prev, priceMax: Number(e.target.value) }))}
                    className="w-full accent-wine"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>$0</span>
                    <span className="font-semibold text-wine">${filters.priceMax}</span>
                    <span>$1000+</span>
                  </div>
                </div>
              </div>

              {/* Star Rating */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Star Rating</h3>
                <div className="space-y-2">
                  {[5, 4, 3].map(star => (
                    <label key={star} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.stars.includes(star)}
                        onChange={() => toggleStar(star)}
                        className="w-4 h-4 accent-wine rounded"
                      />
                      <div className="flex items-center gap-1">
                        {Array.from({ length: star }, (_, i) => (
                          <span key={i} className="text-amber-400 text-sm">★</span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({star} stars)</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Hotel Type */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Hotel Type</h3>
                <div className="flex flex-wrap gap-2">
                  {hotelTypes.map(type => (
                    <button
                      key={type}
                      onClick={() => setFilters(prev => ({ ...prev, type }))}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${
                        filters.type === type
                          ? 'bg-wine text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Amenities</h3>
                <div className="space-y-2">
                  {amenitiesList.map(a => (
                    <label key={a} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.amenities.includes(a)}
                        onChange={() => toggleAmenity(a)}
                        className="w-4 h-4 accent-wine rounded"
                      />
                      <span className="text-sm text-gray-600">{a}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 bg-white rounded-xl shadow-sm p-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    showFilters ? 'bg-wine text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <FiFilter size={15} /> Filters
                  {hasActiveFilters && <span className="bg-white text-wine text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">!</span>}
                </button>
                <span className="text-sm text-gray-500 hidden sm:block">
                  <strong className="text-dark">{filtered.length}</strong> hotels found
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <select
                    value={filters.sortBy}
                    onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
                    className="appearance-none bg-gray-100 border-none rounded-lg pl-3 pr-8 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-wine/20 cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="rating">Top Rated</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                  <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={14} />
                </div>

                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-1.5 rounded ${view === 'grid' ? 'bg-white shadow text-wine' : 'text-gray-500'}`}
                  >
                    <FiGrid size={16} />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={`p-1.5 rounded ${view === 'list' ? 'bg-white shadow text-wine' : 'text-gray-500'}`}
                  >
                    <FiList size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filter chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-4">
                {filters.stars.map(s => (
                  <span key={s} className="flex items-center gap-1 px-3 py-1 bg-wine/10 text-wine rounded-full text-xs font-medium">
                    {s}★ <button onClick={() => toggleStar(s)}><FiX size={10} /></button>
                  </span>
                ))}
                {filters.amenities.map(a => (
                  <span key={a} className="flex items-center gap-1 px-3 py-1 bg-wine/10 text-wine rounded-full text-xs font-medium">
                    {a} <button onClick={() => toggleAmenity(a)}><FiX size={10} /></button>
                  </span>
                ))}
                {filters.type !== 'All Types' && (
                  <span className="flex items-center gap-1 px-3 py-1 bg-wine/10 text-wine rounded-full text-xs font-medium capitalize">
                    {filters.type} <button onClick={() => setFilters(p => ({ ...p, type: 'All Types' }))}><FiX size={10} /></button>
                  </span>
                )}
              </div>
            )}

            {/* Results */}
            {filtered.length > 0 ? (
              <div className={view === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                : 'flex flex-col gap-4'
              }>
                {filtered.map(hotel => (
                  <HotelCard key={hotel.id} hotel={hotel} view={view} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiSearch size={24} className="text-gray-400" />
                </div>
                <h3 className="font-semibold text-dark text-lg mb-2">No Hotels Found</h3>
                <p className="text-gray-500 mb-5">Try adjusting your search or filters to find more options.</p>
                <button onClick={resetFilters} className="btn-primary">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
