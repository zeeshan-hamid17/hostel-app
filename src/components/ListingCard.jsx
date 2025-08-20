import { Link } from 'react-router-dom';
import { MapPin, Star, Wifi, Car, Utensils, Shield, Heart, MessageCircle, Camera } from 'lucide-react';
import { useState } from 'react';

const iconMap = {
  'WiFi': Wifi,
  'Parking': Car,
  'Mess': Utensils,
  'Security': Shield,
  'AC': () => <span className="text-xs">❄️</span>,
  'Gym': () => <span className="text-xs">💪</span>,
  'Study Room': () => <span className="text-xs">📚</span>,
  'Laundry': () => <span className="text-xs">👕</span>,
};

function ListingCard({ hostel, onContact, onSave, compact = false }) {
  const [isSaved, setIsSaved] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    onSave(hostel.id);
  };

  const handleContact = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onContact(hostel.id);
  };

  const getBadgeInfo = (badge) => {
    const badges = {
      'verified-owner': { text: 'Verified Owner', color: 'badge-success' },
      'safety-checked': { text: 'Safety Checked', color: 'badge-success' },
      'photo-verified': { text: 'Photos Verified', color: 'badge-primary' },
      'premium': { text: 'Premium', color: 'badge-warning' }
    };
    return badges[badge] || { text: badge, color: 'badge-primary' };
  };

  if (compact) {
    return (
      <Link to={`/hostel/${hostel.id}`} className="block">
        <div className="card hover:shadow-lg transition-shadow">
          <div className="flex p-4">
            <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={hostel.thumbnail}
                alt={hostel.name}
                className="w-full h-full object-cover"
                onLoad={() => setImageLoaded(true)}
              />
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                  <Camera className="w-6 h-6 text-gray-400" />
                </div>
              )}
            </div>
            
            <div className="ml-4 flex-1">
              <h3 className="font-semibold text-lg mb-1">{hostel.name}</h3>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                {hostel.distanceKm} km away
              </div>
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold text-primary-600">
                  PKR {(hostel.minPrice / 1000)}k - {(hostel.maxPrice / 1000)}k
                </div>
                <div className="flex items-center">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="text-sm font-medium">{hostel.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/hostel/${hostel.id}`} className="block">
      <div className="card hover:shadow-lg transition-all duration-200">
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="relative w-full md:w-80 h-64 md:h-48 overflow-hidden rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
            <img
              src={hostel.thumbnail}
              alt={hostel.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              onLoad={() => setImageLoaded(true)}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                <Camera className="w-8 h-8 text-gray-400" />
              </div>
            )}
            
            {/* Save Button */}
            <button
              onClick={handleSave}
              className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isSaved 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>

            {/* Verification Badges */}
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
              {hostel.verifiedBadges.slice(0, 2).map((badge) => {
                const badgeInfo = getBadgeInfo(badge);
                return (
                  <span key={badge} className={`badge text-xs ${badgeInfo.color}`}>
                    {badgeInfo.text}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-semibold mb-2 hover:text-primary-600 transition-colors">
                  {hostel.name}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{hostel.distanceKm} km from university</span>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center mb-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="font-medium">{hostel.rating}</span>
                  <span className="text-sm text-gray-600 ml-1">({hostel.totalReviews})</span>
                </div>
                <div className="text-2xl font-bold text-primary-600">
                  PKR {(hostel.minPrice / 1000)}k - {(hostel.maxPrice / 1000)}k
                  <div className="text-sm font-normal text-gray-600">per month</div>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-4 line-clamp-2">
              {hostel.description}
            </p>

            {/* Amenities */}
            <div className="flex flex-wrap gap-3 mb-4">
              {hostel.amenities.slice(0, 6).map((amenity) => {
                const IconComponent = iconMap[amenity];
                return (
                  <div key={amenity} className="flex items-center text-sm text-gray-600">
                    {IconComponent ? (
                      <IconComponent className="w-4 h-4 mr-1" />
                    ) : (
                      <div className="w-4 h-4 bg-gray-400 rounded-full mr-1" />
                    )}
                    {amenity}
                  </div>
                );
              })}
              {hostel.amenities.length > 6 && (
                <span className="text-sm text-gray-500">
                  +{hostel.amenities.length - 6} more
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleContact}
                className="btn btn-primary flex-1"
              >
                <MessageCircle className="w-4 h-4" />
                Contact Owner
              </button>
              <button
                onClick={handleSave}
                className={`btn ${isSaved ? 'btn-primary' : 'btn-outline'}`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ListingCard;