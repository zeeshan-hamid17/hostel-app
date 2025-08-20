import { useState, useEffect } from 'react';
import { MapPin, Navigation } from 'lucide-react';

function MapView({ markers, center, onMarkerClick }) {
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  const handleMarkerClick = (marker) => {
    setSelectedMarker(marker);
    onMarkerClick(marker.id);
  };

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const d = R * c;
    return d.toFixed(1);
  };

  // Mock map implementation - in a real app, you'd use Google Maps, Mapbox, etc.
  return (
    <div className="relative w-full h-full bg-gray-200 rounded-lg overflow-hidden">
      {/* Map Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='m0 40l40-40h-40v40zm40 0v-40h-40l40 40z'/%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      {/* University Center */}
      <div 
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
        style={{ left: '50%', top: '50%' }}
      >
        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white border-2 border-white shadow-lg">
          <Navigation className="w-4 h-4" />
        </div>
        <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
          Your University
        </div>
      </div>

      {/* Hostel Markers */}
      {markers.map((marker, index) => {
        // Calculate position relative to center (mock positioning)
        const offsetX = (marker.lng - center.lng) * 800; // Scale factor
        const offsetY = (center.lat - marker.lat) * 600; // Scale factor (inverted for screen coords)
        
        return (
          <div
            key={marker.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
            style={{ 
              left: `calc(50% + ${offsetX}px)`, 
              top: `calc(50% + ${offsetY}px)` 
            }}
            onClick={() => handleMarkerClick(marker)}
          >
            {/* Marker */}
            <div className={`w-10 h-10 rounded-full overflow-hidden border-2 shadow-lg transition-transform hover:scale-110 ${
              selectedMarker?.id === marker.id 
                ? 'border-primary-500 ring-2 ring-primary-200' 
                : 'border-white'
            }`}>
              <img 
                src={marker.thumbnailUrl} 
                alt="Hostel"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Price Badge */}
            <div className="absolute -top-2 -right-2 bg-white text-xs font-semibold px-2 py-1 rounded-full shadow-md border">
              {(marker.price / 1000)}k
            </div>
            
            {/* Verification Badge */}
            {marker.verifiedBadges.includes('verified-owner') && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            )}
            
            {/* Distance from University */}
            {userLocation && (
              <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                {calculateDistance(center.lat, center.lng, marker.lat, marker.lng)} km
              </div>
            )}
          </div>
        );
      })}

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
          <span className="text-lg font-bold">+</span>
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
          <span className="text-lg font-bold">−</span>
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3">
        <div className="text-xs font-semibold mb-2">Legend</div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-primary-500 rounded-full mr-2"></div>
            <span>University</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
            <span>Hostels</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span>Verified</span>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {markers.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75">
          <div className="text-center">
            <div className="loading mx-auto mb-2"></div>
            <p className="text-gray-600">Loading map data...</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MapView;