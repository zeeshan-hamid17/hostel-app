import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Smartphone, Building, Users, Shield, Star, TrendingUp, Zap } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

function EnhancedSearch({ defaultUniversityId, onSearch, searchResults = [] }) {
  const [searchParams, setSearchParams] = useState({
    universityId: defaultUniversityId || '',
    q: '',
    budgetRange: [0, 100000],
    radiusKm: 5,
    gender: '',
    shared: '',
    messIncluded: false,
    sortBy: 'relevance',
    semanticSearch: false
  });
  const [universities, setUniversities] = useState([]);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [savedFilters, setSavedFilters] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const { user } = useUser();

  // Mock universities data
  useEffect(() => {
    setUniversities([
      { id: 'pu-lahore', name: 'Punjab University, Lahore', location: { lat: 31.5204, lng: 74.3587 } },
      { id: 'uol-lahore', name: 'University of Lahore', location: { lat: 31.5204, lng: 74.3587 } },
      { id: 'gc-lahore', name: 'Government College University, Lahore', location: { lat: 31.5204, lng: 74.3587 } },
      { id: 'fast-lahore', name: 'FAST-NU, Lahore', location: { lat: 31.5204, lng: 74.3587 } },
      { id: 'lums-lahore', name: 'LUMS, Lahore', location: { lat: 31.5204, lng: 74.3587 } }
    ]);
  }, []);

  // Mock recent searches
  useEffect(() => {
    setRecentSearches([
      'affordable hostels near PU',
      'female-only accommodation',
      'hostels with security',
      'budget-friendly shared rooms'
    ]);
  }, []);

  // Mock search suggestions
  useEffect(() => {
    if (searchParams.q.length > 2) {
      const suggestions = [
        'hostels with 24/7 security',
        'affordable accommodation near university',
        'female-only hostels with CCTV',
        'hostels with study areas',
        'budget-friendly shared accommodation'
      ].filter(s => s.toLowerCase().includes(searchParams.q.toLowerCase()));
      setSearchSuggestions(suggestions);
    } else {
      setSearchSuggestions([]);
    }
  }, [searchParams.q]);

  const handleSearch = () => {
    const params = {
      ...searchParams,
      timestamp: Date.now()
    };
    
    onSearch(params);
    
    // Save to recent searches
    if (searchParams.q.trim()) {
      setRecentSearches(prev => {
        const newSearches = [searchParams.q.trim(), ...prev.filter(s => s !== searchParams.q.trim())];
        return newSearches.slice(0, 5);
      });
    }
  };

  const handleQuickSearch = (query) => {
    setSearchParams(prev => ({ ...prev, q: query }));
    onSearch({ ...searchParams, q: query, timestamp: Date.now() });
  };

  const handleFilterChange = (key, value) => {
    setSearchParams(prev => ({ ...prev, [key]: value }));
  };

  const saveFilter = () => {
    const filterName = prompt('Enter a name for this filter:');
    if (filterName) {
      setSavedFilters(prev => [...prev, { name: filterName, params: { ...searchParams } }]);
    }
  };

  const loadFilter = (filter) => {
    setSearchParams(filter.params);
    onSearch(filter.params);
  };

  const deleteFilter = (filterName) => {
    setSavedFilters(prev => prev.filter(f => f.name !== filterName));
  };

  const getSemanticSearchDescription = () => {
    if (searchParams.semanticSearch) {
      return "AI-powered search that understands natural language queries and finds relevant hostels based on meaning, not just keywords.";
    }
    return "Traditional keyword-based search for exact matches.";
  };

  const renderSearchBar = () => (
    <div className="relative">
      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchParams.q}
            onChange={(e) => handleFilterChange('q', e.target.value)}
            placeholder="Search hostels by name, location, or features..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          
          {/* Search Suggestions */}
          {searchSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 mt-1">
              {searchSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickSearch(suggestion)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700 border-b border-gray-100 last:border-b-0"
                >
                  <Search className="inline w-4 h-4 mr-2 text-gray-400" />
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
        
        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center space-x-2"
        >
          <Search className="w-5 h-5" />
          <span>Search</span>
        </button>
      </div>
    </div>
  );

  const renderUniversitySelector = () => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Select University
      </label>
      <select
        value={searchParams.universityId}
        onChange={(e) => handleFilterChange('universityId', e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
      >
        <option value="">All Universities</option>
        {universities.map((university) => (
          <option key={university.id} value={university.id}>
            {university.name}
          </option>
        ))}
      </select>
    </div>
  );

  const renderSemanticSearchToggle = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          <span className="text-sm font-medium text-gray-700">Smart Search</span>
        </div>
        <button
          onClick={() => handleFilterChange('semanticSearch', !searchParams.semanticSearch)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            searchParams.semanticSearch ? 'bg-primary-500' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              searchParams.semanticSearch ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      
      <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
        <p className="font-medium mb-1">How it works:</p>
        <p>{getSemanticSearchDescription()}</p>
        {searchParams.semanticSearch && (
          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
            <p className="text-blue-800 text-xs">
              💡 Try queries like: "safe hostels for female students" or "affordable accommodation near campus"
            </p>
          </div>
        )}
      </div>
    </div>
  );

  const renderAdvancedFilters = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Budget Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Monthly Budget (PKR)
          </label>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              value={searchParams.budgetRange[0]}
              onChange={(e) => handleFilterChange('budgetRange', [parseInt(e.target.value), searchParams.budgetRange[1]])}
              placeholder="Min"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <span className="text-gray-500">to</span>
            <input
              type="number"
              value={searchParams.budgetRange[1]}
              onChange={(e) => handleFilterChange('budgetRange', [searchParams.budgetRange[0], parseInt(e.target.value)])}
              placeholder="Max"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Radius */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Distance from University (km)
          </label>
          <input
            type="range"
            min="0.5"
            max="10"
            step="0.5"
            value={searchParams.radiusKm}
            onChange={(e) => handleFilterChange('radiusKm', parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>0.5 km</span>
            <span>{searchParams.radiusKm} km</span>
            <span>10 km</span>
          </div>
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender Preference
          </label>
          <select
            value={searchParams.gender}
            onChange={(e) => handleFilterChange('gender', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Any</option>
            <option value="male">Male Only</option>
            <option value="female">Female Only</option>
            <option value="mixed">Mixed</option>
          </select>
        </div>

        {/* Room Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Room Type
          </label>
          <select
            value={searchParams.shared}
            onChange={(e) => handleFilterChange('shared', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Any</option>
            <option value="shared">Shared</option>
            <option value="private">Private</option>
          </select>
        </div>
      </div>

      {/* Additional Options */}
      <div className="space-y-3">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={searchParams.messIncluded}
            onChange={(e) => handleFilterChange('messIncluded', e.target.checked)}
            className="mr-2 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-gray-700">Mess/Meals Included</span>
        </label>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={searchParams.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="relevance">Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="distance">Distance</option>
            <option value="rating">Rating</option>
            <option value="verified">Verification Status</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderSavedFilters = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-gray-700">Saved Filters</h4>
        <button
          onClick={saveFilter}
          className="text-xs text-primary-600 hover:text-primary-700"
        >
          Save Current
        </button>
      </div>
      
      {savedFilters.length > 0 ? (
        <div className="space-y-2">
          {savedFilters.map((filter, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
              <button
                onClick={() => loadFilter(filter)}
                className="text-sm text-gray-700 hover:text-primary-600 text-left flex-1"
              >
                {filter.name}
              </button>
              <button
                onClick={() => deleteFilter(filter.name)}
                className="text-red-500 hover:text-red-700 text-xs"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-gray-500">No saved filters yet</p>
      )}
    </div>
  );

  const renderRecentSearches = () => (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-gray-700">Recent Searches</h4>
      <div className="space-y-2">
        {recentSearches.map((search, index) => (
          <button
            key={index}
            onClick={() => handleQuickSearch(search)}
            className="w-full text-left p-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg hover:text-primary-600 transition-colors"
          >
            <Search className="inline w-4 h-4 mr-2 text-gray-400" />
            {search}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Main Search Bar */}
      {renderSearchBar()}

      {/* University Selector */}
      {renderUniversitySelector()}

      {/* Semantic Search Toggle */}
      {renderSemanticSearchToggle()}

      {/* Advanced Filters Toggle */}
      <div className="border-t border-gray-200 pt-4">
        <button
          onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
          className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900"
        >
          <Filter className="w-4 h-4" />
          <span>Advanced Filters</span>
          <span className={`transform transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </button>
      </div>

      {/* Advanced Filters Panel */}
      {isAdvancedOpen && (
        <div className="bg-gray-50 p-4 rounded-lg space-y-6">
          {renderAdvancedFilters()}
          
          <div className="border-t border-gray-200 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderSavedFilters()}
              {renderRecentSearches()}
            </div>
          </div>
        </div>
      )}

      {/* Search Results Summary */}
      {searchResults.length > 0 && (
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {searchResults.length} hostels found
              </span>
              {searchParams.semanticSearch && (
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full flex items-center">
                  <Zap className="w-3 h-3 mr-1" />
                  Smart Search
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Shield className="w-4 h-4" />
              <span>{searchResults.filter(h => h.verified).length} verified</span>
              <Star className="w-4 h-4" />
              <span>Avg: {(searchResults.reduce((sum, h) => sum + h.rating, 0) / searchResults.length).toFixed(1)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EnhancedSearch;
