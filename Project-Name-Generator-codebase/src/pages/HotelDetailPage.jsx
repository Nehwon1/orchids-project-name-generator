import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FiMapPin, FiStar, FiWifi, FiArrowLeft, FiChevronLeft, FiChevronRight,
  FiShare2, FiHeart, FiCheck, FiUsers, FiCalendar, FiArrowRight
} from 'react-icons/fi';
import { hotels } from '../data/hotels';

const amenityIconMap = {
  'Free WiFi': '📶', 'Pool': '🏊', 'Spa': '💆', 'Restaurant': '🍽️',
  'Gym': '💪', 'Bar': '🍸', 'Room Service': '🛎️', 'Parking': '🅿️',
  'Beach Access': '🏖️', 'Airport Shuttle': '✈️', 'Conference Rooms': '💼',
  'Hammam': '🛁', 'Safari Desk': '🦁', 'Game Drives': '🚙',
  'Bush Walks': '🌿', 'All Inclusive': '🌟', 'Fine Dining': '🍷',
  'Business Center': '💼', 'Water Sports': '🏄', 'Guided Tours': '🗺️',
  'Concierge': '🔔', 'Airport Transfer': '🚗', 'Rooftop Pool': '🌆',
  'Rooftop Terrace': '🌇', 'Courtyard Pool': '🏡', 'Private Pool': '💦',
};

export default function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const hotel = hotels.find(h => h.id === Number(id));
  const [currentImg, setCurrentImg] = useState(0);
  const [liked, setLiked] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    checkIn: '', checkOut: '', guests: 2,
  });

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-dark mb-3">Hotel Not Found</h2>
          <Link to="/hotels" className="btn-primary">Back to Hotels</Link>
        </div>
      </div>
    );
  }

  const images = hotel.images || [hotel.image];
  const nights = bookingForm.checkIn && bookingForm.checkOut
    ? Math.max(1, Math.round((new Date(bookingForm.checkOut) - new Date(bookingForm.checkIn)) / 86400000))
    : 1;

  const roomPrice = selectedRoom?.price || hotel.price;
  const totalPrice = roomPrice * nights;

  const handleBooking = (e) => {
    e.preventDefault();
    if (!selectedRoom) {
      alert('Please select a room type');
      return;
    }
    navigate('/checkout', {
      state: {
        hotel,
        room: selectedRoom,
        checkIn: bookingForm.checkIn,
        checkOut: bookingForm.checkOut,
        guests: bookingForm.guests,
        nights,
        total: totalPrice,
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-wine">Home</Link>
          <span>/</span>
          <Link to="/hotels" className="hover:text-wine">Hotels</Link>
          <span>/</span>
          <span className="text-dark font-medium truncate">{hotel.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {hotel.badge && <span className="badge-wine">{hotel.badge}</span>}
              <span className="badge bg-gray-100 text-gray-600 capitalize">{hotel.type}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-dark mb-2">
              {hotel.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <FiMapPin size={14} className="text-wine" /> {hotel.location}
              </span>
              <span className="flex items-center gap-1">
                <FiStar size={14} className="fill-amber-400 text-amber-400" />
                <strong className="text-dark">{hotel.rating}</strong>
                <span>({hotel.reviewCount} reviews)</span>
              </span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: hotel.stars }, (_, i) => (
                  <span key={i} className="text-amber-400">★</span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2.5 rounded-xl border transition-all ${liked ? 'bg-wine/10 border-wine text-wine' : 'bg-white border-gray-200 text-gray-500 hover:border-wine hover:text-wine'}`}
            >
              <FiHeart size={18} className={liked ? 'fill-wine' : ''} />
            </button>
            <button className="p-2.5 rounded-xl border border-gray-200 bg-white text-gray-500 hover:border-wine hover:text-wine transition-all">
              <FiShare2 size={18} />
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-8">
          <div className="grid grid-cols-4 gap-2 h-72 sm:h-96 rounded-2xl overflow-hidden">
            <div className="col-span-3 relative group">
              <img
                src={images[currentImg]}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setCurrentImg(Math.max(0, currentImg - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FiChevronLeft size={18} />
              </button>
              <button
                onClick={() => setCurrentImg(Math.min(images.length - 1, currentImg + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FiChevronRight size={18} />
              </button>
              <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full">
                {currentImg + 1} / {images.length}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {images.slice(0, 3).map((img, i) => (
                <div
                  key={i}
                  onClick={() => setCurrentImg(i)}
                  className={`flex-1 relative cursor-pointer rounded-xl overflow-hidden transition-all ${i === currentImg ? 'ring-2 ring-wine' : 'opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  {i === 2 && images.length > 3 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm font-semibold">
                      +{images.length - 3} more
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h2 className="font-display text-xl font-bold text-dark mb-4">About This Hotel</h2>
              <p className="text-gray-600 leading-relaxed">{hotel.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h2 className="font-display text-xl font-bold text-dark mb-5">Amenities & Services</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {hotel.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                    <span className="text-xl">{amenityIconMap[a] || '✓'}</span>
                    <span className="text-sm text-gray-700 font-medium">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room Types */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h2 className="font-display text-xl font-bold text-dark mb-5">Available Rooms</h2>
              <div className="space-y-4">
                {hotel.rooms.map(room => (
                  <div
                    key={room.type}
                    onClick={() => room.available && setSelectedRoom(room)}
                    className={`relative p-5 rounded-xl border-2 transition-all cursor-pointer ${
                      !room.available ? 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50' :
                      selectedRoom?.type === room.type
                        ? 'border-wine bg-wine/5 shadow-md'
                        : 'border-gray-200 hover:border-wine/50 hover:bg-gray-50'
                    }`}
                  >
                    {!room.available && (
                      <span className="absolute top-3 right-3 badge bg-red-100 text-red-600">Sold Out</span>
                    )}
                    {selectedRoom?.type === room.type && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-wine rounded-full flex items-center justify-center">
                        <FiCheck size={12} className="text-white" />
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-dark mb-1">{room.type}</h3>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                          <span>📐 {room.size}</span>
                          <span>🛏️ {room.beds}</span>
                          <span>👥 Up to {room.guests} guests</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xl font-bold text-wine">${room.price}</div>
                        <div className="text-xs text-gray-400">per night</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-xl font-bold text-dark">Guest Reviews</h2>
                <div className="flex items-center gap-2">
                  <div className="text-3xl font-bold text-wine font-display">{hotel.rating}</div>
                  <div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={i < Math.round(hotel.rating) ? 'text-amber-400' : 'text-gray-300'}>★</span>
                      ))}
                    </div>
                    <div className="text-xs text-gray-400">{hotel.reviewCount} reviews</div>
                  </div>
                </div>
              </div>
              <div className="space-y-5">
                {hotel.reviews.map((review, i) => (
                  <div key={i} className="pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-wine rounded-full flex items-center justify-center text-white font-bold shrink-0">
                        {review.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-dark text-sm">{review.name}</div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: review.rating }, (_, i) => (
                            <span key={i} className="text-amber-400 text-xs">★</span>
                          ))}
                          <span className="text-gray-400 text-xs ml-1">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-luxury p-6 sticky top-24">
              <div className="text-center pb-4 border-b border-gray-100 mb-5">
                <div className="text-3xl font-bold text-wine font-display">${hotel.price}</div>
                <div className="text-gray-400 text-sm">starting from / night</div>
              </div>

              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                    <FiCalendar size={11} className="inline mr-1" /> Check-in
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingForm.checkIn}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setBookingForm(p => ({ ...p, checkIn: e.target.value }))}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                    <FiCalendar size={11} className="inline mr-1" /> Check-out
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingForm.checkOut}
                    min={bookingForm.checkIn || new Date().toISOString().split('T')[0]}
                    onChange={e => setBookingForm(p => ({ ...p, checkOut: e.target.value }))}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                    <FiUsers size={11} className="inline mr-1" /> Guests
                  </label>
                  <select
                    value={bookingForm.guests}
                    onChange={e => setBookingForm(p => ({ ...p, guests: e.target.value }))}
                    className="input-field text-sm"
                  >
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                  </select>
                </div>

                {selectedRoom ? (
                  <div className="bg-wine/5 border border-wine/20 rounded-xl p-3">
                    <div className="text-xs text-gray-500 mb-1">Selected Room</div>
                    <div className="font-semibold text-dark text-sm">{selectedRoom.type}</div>
                    <div className="flex justify-between mt-2 pt-2 border-t border-wine/10">
                      <span className="text-sm text-gray-500">${selectedRoom.price} × {nights} night{nights > 1 ? 's' : ''}</span>
                      <span className="font-bold text-wine">${totalPrice}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-lg">
                    ↑ Please select a room type above to continue
                  </p>
                )}

                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  Book Now <FiArrowRight size={16} />
                </button>
              </form>

              <div className="mt-4 space-y-2">
                {['Free cancellation up to 24hrs', 'Best price guaranteed', 'Instant confirmation'].map(f => (
                  <div key={f} className="flex items-center gap-2 text-xs text-gray-500">
                    <FiCheck size={12} className="text-green-500 shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
