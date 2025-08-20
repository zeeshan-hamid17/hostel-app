import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import EnhancedSearch from '../components/EnhancedSearch';
import FiltersPanel from '../components/FiltersPanel';
import MapView from '../components/MapView';
import ListingCard from '../components/ListingCard';
import { Filter, Map, List, SlidersHorizontal, ChevronUp, ChevronDown, Search as SearchIcon } from 'lucide-react';

// Mock data for demonstration
const mockHostels = [
  {
    id: '1',
    name: 'Green Valley Hostel',
    thumbnail: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    minPrice: 18000,
    maxPrice: 25000,
    distanceKm: 0.8,
    rating: 4.7,
    verifiedBadges: ['verified-owner', 'safety-checked', 'photo-verified'],
    location: { lat: 31.5204, lng: 74.3587 },
    description: 'Modern hostel with AC rooms, mess facility, and 24/7 security',
    amenities: ['AC', 'WiFi', 'Mess', 'Security', 'Laundry'],
    totalReviews: 45,
    universityId: 'pu-lahore'
  },
  {
    id: '2',
    name: 'Student Paradise',
    thumbnail: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800',
    minPrice: 15000,
    maxPrice: 22000,
    distanceKm: 1.2,
    rating: 4.5,
    verifiedBadges: ['verified-owner', 'photo-verified'],
    location: { lat: 31.5304, lng: 74.3687 },
    description: 'Budget-friendly accommodation with all basic amenities',
    amenities: ['WiFi', 'Mess', 'Security', 'Common Room'],
    totalReviews: 32,
    universityId: 'pu-lahore'
  },
  {
    id: '3',
    name: 'Elite Student Residence',
    thumbnail: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800',
    minPrice: 28000,
    maxPrice: 35000,
    distanceKm: 0.5,
    rating: 4.9,
    verifiedBadges: ['verified-owner', 'safety-checked', 'photo-verified', 'premium'],
    location: { lat: 31.5104, lng: 74.3487 },
    description: 'Premium hostel with luxury amenities and single rooms',
    amenities: ['AC', 'WiFi', 'Mess', 'Gym', 'Study Room', 'Parking'],
    totalReviews: 67,
    universityId: 'pu-lahore'
  }
];

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hostels, setHostels] = useState(mockHostels);
  const [filteredHostels, setFilteredHostels] = useState(mockHostels);
  const [filters, setFilters] = useState({
    budgetRange: [10000, 50000],
    radiusKm: 5,
    gender: 'any',
    shared: null,
    messIncluded: false,
    amenities: [],
    verifiedOnly: false
  });
  const [viewMode, setViewMode] = useState('list'); // list | map
  const [showFilters, setShowFilters] = useState(false);
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [quickSearchQuery, setQuickSearchQuery] = useState('');
  const [lastScrollY, setLastScrollY] = useState(0);

  // Initialize search from URL params
  useEffect(() => {
    const university = searchParams.get('university');
    const query = searchParams.get('q');
    
    if (university || query) {
      handleSearch({ universityId: university, q: query });
    }
  }, [searchParams]);

  const handleSearch = (searchData) => {
    console.log('Search data:', searchData);
    // In a real app, this would make an API call
    // For now, we'll just filter the mock data
    let filtered = hostels;
    
    if (searchData.q) {
      filtered = filtered.filter(hostel => 
        hostel.name.toLowerCase().includes(searchData.q.toLowerCase()) ||
        hostel.description.toLowerCase().includes(searchData.q.toLowerCase())
      );
    }
    
    setFilteredHostels(filtered);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    
    // Apply filters
    let filtered = hostels.filter(hostel => {
      // Budget filter
      if (hostel.minPrice > newFilters.budgetRange[1] || hostel.maxPrice < newFilters.budgetRange[0]) {
        return false;
      }
      
      // Distance filter
      if (hostel.distanceKm > newFilters.radiusKm) {
        return false;
      }
      
      // Verified only filter
      if (newFilters.verifiedOnly && !hostel.verifiedBadges.includes('verified-owner')) {
        return false;
      }
      
      // Amenities filter
      if (newFilters.amenities.length > 0) {
        const hasAllAmenities = newFilters.amenities.every(amenity => 
          hostel.amenities.some(hostelAmenity => 
            hostelAmenity.toLowerCase().includes(amenity.toLowerCase())
          )
        );
        if (!hasAllAmenities) return false;
      }
      
      return true;
    });
    
    setFilteredHostels(filtered);
  };

  const handleQuickSearch = () => {
    if (quickSearchQuery.trim()) {
      handleSearch({ q: quickSearchQuery.trim() });
    }
  };

  const handleQuickSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleQuickSearch();
    }
  };

  const mapMarkers = filteredHostels.map(hostel => ({
    id: hostel.id,
    lat: hostel.location.lat,
    lng: hostel.location.lng,
    thumbnailUrl: hostel.thumbnail,
    price: hostel.minPrice,
    verifiedBadges: hostel.verifiedBadges
  }));

  // Auto-collapse search on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Auto-collapse when scrolling down significantly
      if (currentScrollY > lastScrollY + 100 && currentScrollY > 200) {
        setIsSearchExpanded(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header - Collapsible */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 transition-all duration-300">
        <div className="container">
          {/* Collapsed Search Bar */}
          {!isSearchExpanded && (
            <div className="py-3 animate-in slide-in-from-top-2 duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1 max-w-2xl">
                  <div className="relative flex-1">
                    <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Quick search hostels..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                      value={quickSearchQuery}
                      onChange={(e) => setQuickSearchQuery(e.target.value)}
                      onKeyPress={handleQuickSearchKeyPress}
                    />
                  </div>
                  <button 
                    onClick={handleQuickSearch}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm"
                  >
                    Search
                  </button>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                    {filteredHostels.length} hostels found
                  </span>
                  <button
                    onClick={() => setIsSearchExpanded(true)}
                    className="flex items-center space-x-2 text-sm text-primary-600 hover:text-primary-700 transition-colors px-4 py-2 rounded-lg hover:bg-primary-50 border border-primary-200 bg-primary-50 shadow-sm animate-pulse"
                  >
                    <span>Advanced Search</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Subtle hint about expanded search */}
              <div className="mt-3 text-center">
                <p className="text-xs text-gray-500">
                  💡 Click "Advanced Search" for more filters and options
                </p>
              </div>
            </div>
          )}

          {/* Expanded Search Section */}
          {isSearchExpanded && (
            <div className="py-4 animate-in slide-in-from-top-2 duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                    <SearchIcon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h1 className="text-xl font-semibold text-gray-900">Find Your Perfect Hostel</h1>
                </div>
                <button
                  onClick={() => setIsSearchExpanded(false)}
                  className="flex items-center space-x-2 text-sm text-gray-600 hover:text-primary-600 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
                >
                  <span>Collapse</span>
                  <ChevronUp className="w-4 h-4" />
                </button>
              </div>
              
              <EnhancedSearch 
                defaultUniversityId={searchParams.get('university')}
                onSearch={handleSearch}
                searchResults={filteredHostels}
              />
              
              {/* Controls */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {filteredHostels.length} hostels found
                  </span>
                  
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="btn btn-outline btn-sm md:hidden"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    Filters
                  </button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    <List className="w-4 h-4" />
                    <span className="hidden sm:inline">List</span>
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`btn btn-sm ${viewMode === 'map' ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    <Map className="w-4 h-4" />
                    <span className="hidden sm:inline">Map</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="container py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:w-80 ${showFilters || window.innerWidth >= 1024 ? 'block' : 'hidden'}`}>
            <div className={`sticky ${isSearchExpanded ? 'top-32' : 'top-24'} transition-all duration-300`}>
              <FiltersPanel 
                filters={filters}
                onChange={handleFilterChange}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {viewMode === 'list' ? (
              <div className="space-y-6">
                {filteredHostels.map(hostel => (
                  <ListingCard
                    key={hostel.id}
                    hostel={hostel}
                    onContact={(id) => console.log('Contact hostel:', id)}
                    onSave={(id) => console.log('Save hostel:', id)}
                  />
                ))}
                
                {filteredHostels.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Filter className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No hostels found</h3>
                    <p className="text-gray-600 mb-4">
                      Try adjusting your filters or search criteria
                    </p>
                    <button
                      onClick={() => {
                        setFilters({
                          budgetRange: [10000, 50000],
                          radiusKm: 5,
                          gender: 'any',
                          shared: null,
                          messIncluded: false,
                          amenities: [],
                          verifiedOnly: false
                        });
                        setFilteredHostels(hostels);
                      }}
                      className="btn btn-primary"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-[600px] rounded-lg overflow-hidden">
                <MapView
                  markers={mapMarkers}
                  center={{ lat: 31.5204, lng: 74.3587 }}
                  onMarkerClick={(id) => {
                    setSelectedHostel(filteredHostels.find(h => h.id === id));
                  }}
                />
                
                {/* Selected Hostel Card Overlay */}
                {selectedHostel && (
                  <div className="absolute bottom-4 left-4 right-4 lg:right-auto lg:w-96">
                    <ListingCard
                      hostel={selectedHostel}
                      onContact={(id) => console.log('Contact hostel:', id)}
                      onSave={(id) => console.log('Save hostel:', id)}
                      compact
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Search;