import { Link } from 'react-router-dom';
import { FiMapPin, FiStar, FiWifi, FiArrowRight } from 'react-icons/fi';

const amenityIcons = { 'Free WiFi': <FiWifi size={12} /> };

export default function HotelCard({ hotel, view = 'grid' }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(hotel.stars));

  if (view === 'list') {
    return (
      <div className="card flex flex-col sm:flex-row group">
        <div className="sm:w-72 h-48 sm:h-auto relative overflow-hidden shrink-0">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {hotel.badge && (
            <span className="absolute top-3 left-3 bg-wine text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              {hotel.badge}
            </span>
          )}
        </div>
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-display font-bold text-lg text-dark group-hover:text-wine transition-colors">
                {hotel.name}
              </h3>
              <div className="flex items-center gap-1 shrink-0">
                <FiStar className="fill-amber-400 text-amber-400" size={14} />
                <span className="text-sm font-semibold text-dark">{hotel.rating}</span>
                <span className="text-xs text-gray-400">({hotel.reviewCount})</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
              <FiMapPin size={13} className="text-wine shrink-0" />
              <span>{hotel.location}</span>
            </div>
            <div className="flex items-center gap-0.5 mb-3">
              {stars.map((filled, i) => (
                <span key={i} className={`text-sm ${filled ? 'text-amber-400' : 'text-gray-300'}`}>★</span>
              ))}
            </div>
            <p className="text-gray-500 text-sm line-clamp-2 mb-3">{hotel.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {hotel.amenities.slice(0, 4).map(a => (
                <span key={a} className="badge-wine text-xs">{a}</span>
              ))}
              {hotel.amenities.length > 4 && (
                <span className="badge bg-gray-100 text-gray-500">+{hotel.amenities.length - 4}</span>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold text-wine">${hotel.price}</span>
              <span className="text-gray-400 text-sm">/night</span>
            </div>
            <Link
              to={`/hotel/${hotel.id}`}
              className="btn-primary py-2.5 px-5 text-sm flex items-center gap-2"
            >
              View Hotel <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card group">
      <div className="relative h-52 overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-card-gradient" />
        {hotel.badge && (
          <span className="absolute top-3 left-3 bg-wine text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {hotel.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            {stars.map((filled, i) => (
              <span key={i} className={`text-sm ${filled ? 'text-amber-400' : 'text-gray-300'}`}>★</span>
            ))}
          </div>
          <div className="glass rounded-lg px-2 py-1 flex items-center gap-1">
            <FiStar className="fill-amber-400 text-amber-400" size={12} />
            <span className="text-white text-xs font-semibold">{hotel.rating}</span>
            <span className="text-white/70 text-xs">({hotel.reviewCount})</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display font-bold text-dark text-base mb-1 group-hover:text-wine transition-colors line-clamp-1">
          {hotel.name}
        </h3>
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <FiMapPin size={12} className="text-wine shrink-0" />
          <span className="truncate">{hotel.location}</span>
        </div>
        <div className="flex flex-wrap gap-1 mb-4">
          {hotel.amenities.slice(0, 3).map(a => (
            <span key={a} className="badge-wine">{a}</span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-xl font-bold text-wine">${hotel.price}</span>
            <span className="text-gray-400 text-xs">/night</span>
          </div>
          <Link
            to={`/hotel/${hotel.id}`}
            className="btn-primary py-2 px-4 text-sm"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
