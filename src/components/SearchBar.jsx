import { useState } from 'react';
import { Search, MapPin, DollarSign, Users } from 'lucide-react';

const universities = [
  { id: 'pu-lahore', name: 'University of the Punjab' },
  { id: 'lums', name: 'LUMS' },
  { id: 'uet-lahore', name: 'UET Lahore' },
  { id: 'lcwu', name: 'Lahore College for Women University' },
  { id: 'gc-lahore', name: 'GC University Lahore' },
];

function SearchBar({ defaultUniversityId, onSearch }) {
  const [searchMode, setSearchMode] = useState('quick'); // quick | advanced
  const [query, setQuery] = useState('');
  const [universityId, setUniversityId] = useState(defaultUniversityId || '');
  const [budgetRange, setBudgetRange] = useState([15000, 35000]);
  const [radiusKm, setRadiusKm] = useState(3);
  const [gender, setGender] = useState('any');
  const [shared, setShared] = useState(null);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = {
      universityId,
      q: query,
      budgetRange,
      radiusKm: 5,
      gender: 'any',
      shared: null,
      messIncluded: false,
      sortBy: 'relevance'
    };
    onSearch(params);
  };

  const handleAdvancedSearch = (e) => {
    e.preventDefault();
    const params = {
      universityId,
      q: query,
      budgetRange,
      radiusKm,
      gender,
      shared,
      messIncluded: false,
      sortBy: 'relevance'
    };
    onSearch(params);
  };

  return (
    <div className="card">
      <div className="card-body">
        {/* Search Mode Toggle */}
        <div className="flex items-center gap-4 mb-4">
          <button
            type="button"
            onClick={() => setSearchMode('quick')}
            className={`btn btn-sm ${searchMode === 'quick' ? 'btn-primary' : 'btn-ghost'}`}
          >
            Quick Search
          </button>
          <button
            type="button"
            onClick={() => setSearchMode('advanced')}
            className={`btn btn-sm ${searchMode === 'advanced' ? 'btn-primary' : 'btn-ghost'}`}
          >
            Advanced
          </button>
        </div>

        {searchMode === 'quick' ? (
          <form onSubmit={handleQuickSearch}>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="quick-search" className="sr-only">Search hostels</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    id="quick-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by hostel name, area, or features..."
                    className="input pl-10"
                  />
                </div>
              </div>
              
              <div className="md:w-64">
                <label htmlFor="university-select" className="sr-only">Select university</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <select
                    id="university-select"
                    value={universityId}
                    onChange={(e) => setUniversityId(e.target.value)}
                    className="input pl-10 appearance-none"
                  >
                    <option value="">Select University</option>
                    {universities.map((uni) => (
                      <option key={uni.id} value={uni.id}>
                        {uni.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary">
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleAdvancedSearch} className="space-y-4">
            {/* Search Query and University */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label htmlFor="adv-search" className="label">Search Query</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    id="adv-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Hostel name, area, features..."
                    className="input pl-10"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="adv-university" className="label">University</label>
                <select
                  id="adv-university"
                  value={universityId}
                  onChange={(e) => setUniversityId(e.target.value)}
                  className="input"
                >
                  <option value="">Select University</option>
                  {universities.map((uni) => (
                    <option key={uni.id} value={uni.id}>
                      {uni.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Budget Range */}
            <div className="form-group">
              <label className="label">Budget Range (PKR per month)</label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <input
                    type="number"
                    value={budgetRange[0]}
                    onChange={(e) => setBudgetRange([parseInt(e.target.value), budgetRange[1]])}
                    placeholder="Min"
                    className="input"
                  />
                </div>
                <span className="text-gray-400">to</span>
                <div className="flex-1">
                  <input
                    type="number"
                    value={budgetRange[1]}
                    onChange={(e) => setBudgetRange([budgetRange[0], parseInt(e.target.value)])}
                    placeholder="Max"
                    className="input"
                  />
                </div>
              </div>
            </div>

            {/* Distance and Preferences */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="form-group">
                <label className="label">Max Distance (km)</label>
                <input
                  type="number"
                  value={radiusKm}
                  onChange={(e) => setRadiusKm(parseInt(e.target.value))}
                  min="1"
                  max="20"
                  className="input"
                />
              </div>
              
              <div className="form-group">
                <label className="label">Gender Preference</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="input"
                >
                  <option value="any">Any</option>
                  <option value="male">Male Only</option>
                  <option value="female">Female Only</option>
                  <option value="mixed">Mixed</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="label">Room Type</label>
                <select
                  value={shared || ''}
                  onChange={(e) => setShared(e.target.value === '' ? null : e.target.value === 'true')}
                  className="input"
                >
                  <option value="">Any</option>
                  <option value="false">Private Room</option>
                  <option value="true">Shared Room</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <button type="submit" className="btn btn-primary">
                <Search className="w-4 h-4" />
                Search with Filters
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default SearchBar;