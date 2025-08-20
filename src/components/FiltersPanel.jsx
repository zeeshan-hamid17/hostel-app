import { useState, useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

const amenityOptions = [
  'AC', 'WiFi', 'Mess', 'Security', 'Laundry', 'Gym', 'Study Room', 'Parking', 'CCTV', 'Backup Power'
];

function FiltersPanel({ filters, onChange }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const [savedFilters, setSavedFilters] = useState([]);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onChange(newFilters);
  };

  const handleAmenityToggle = (amenity) => {
    const currentAmenities = localFilters.amenities || [];
    const newAmenities = currentAmenities.includes(amenity)
      ? currentAmenities.filter(a => a !== amenity)
      : [...currentAmenities, amenity];
    
    handleFilterChange('amenities', newAmenities);
  };

  const clearFilters = () => {
    const defaultFilters = {
      budgetRange: [10000, 50000],
      radiusKm: 5,
      gender: 'any',
      shared: null,
      messIncluded: false,
      amenities: [],
      verifiedOnly: false
    };
    setLocalFilters(defaultFilters);
    onChange(defaultFilters);
  };

  const saveCurrentFilters = () => {
    const name = prompt('Name for this filter set:');
    if (name) {
      const newSavedFilter = {
        id: Date.now().toString(),
        name,
        filters: localFilters
      };
      setSavedFilters([...savedFilters, newSavedFilter]);
    }
  };

  const loadSavedFilter = (savedFilter) => {
    setLocalFilters(savedFilter.filters);
    onChange(savedFilter.filters);
  };

  return (
    <div className="card">
      <div className="card-body">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center">
            <SlidersHorizontal className="w-5 h-5 mr-2" />
            Filters
          </h3>
          <button
            onClick={clearFilters}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Clear All
          </button>
        </div>

        <div className="space-y-6">
          {/* Budget Range */}
          <div>
            <label className="label">Budget Range (PKR/month)</label>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>PKR {localFilters.budgetRange[0].toLocaleString()}</span>
                <span>PKR {localFilters.budgetRange[1].toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="60000"
                step="2500"
                value={localFilters.budgetRange[0]}
                onChange={(e) => {
                  const newMin = parseInt(e.target.value);
                  if (newMin < localFilters.budgetRange[1]) {
                    handleFilterChange('budgetRange', [newMin, localFilters.budgetRange[1]]);
                  }
                }}
                className="w-full"
              />
              <input
                type="range"
                min="5000"
                max="60000"
                step="2500"
                value={localFilters.budgetRange[1]}
                onChange={(e) => {
                  const newMax = parseInt(e.target.value);
                  if (newMax > localFilters.budgetRange[0]) {
                    handleFilterChange('budgetRange', [localFilters.budgetRange[0], newMax]);
                  }
                }}
                className="w-full"
              />
            </div>
          </div>

          {/* Distance */}
          <div>
            <label className="label">Max Distance from University</label>
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={localFilters.radiusKm}
                onChange={(e) => handleFilterChange('radiusKm', parseFloat(e.target.value))}
                className="flex-1"
              />
              <span className="text-sm text-gray-600 w-12">{localFilters.radiusKm} km</span>
            </div>
          </div>

          {/* Gender Preference */}
          <div>
            <label className="label">Gender Preference</label>
            <div className="space-y-2">
              {['any', 'male', 'female', 'mixed'].map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="radio"
                    name="gender"
                    value={option}
                    checked={localFilters.gender === option}
                    onChange={(e) => handleFilterChange('gender', e.target.value)}
                    className="mr-2"
                  />
                  <span className="capitalize">{option === 'any' ? 'No Preference' : option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Room Type */}
          <div>
            <label className="label">Room Type</label>
            <div className="space-y-2">
              {[
                { value: null, label: 'No Preference' },
                { value: false, label: 'Private Room' },
                { value: true, label: 'Shared Room' }
              ].map((option) => (
                <label key={option.label} className="flex items-center">
                  <input
                    type="radio"
                    name="roomType"
                    checked={localFilters.shared === option.value}
                    onChange={() => handleFilterChange('shared', option.value)}
                    className="mr-2"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <label className="label">Amenities</label>
            <div className="grid grid-cols-2 gap-2">
              {amenityOptions.map((amenity) => (
                <label key={amenity} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={localFilters.amenities.includes(amenity)}
                    onChange={() => handleAmenityToggle(amenity)}
                    className="mr-2"
                  />
                  <span className="text-sm">{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={localFilters.messIncluded}
                onChange={(e) => handleFilterChange('messIncluded', e.target.checked)}
                className="mr-2"
              />
              <span>Mess Facility Required</span>
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={localFilters.verifiedOnly}
                onChange={(e) => handleFilterChange('verifiedOnly', e.target.checked)}
                className="mr-2"
              />
              <span>Verified Listings Only</span>
            </label>
          </div>
        </div>

        {/* Saved Filters */}
        {savedFilters.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-medium mb-3">Saved Filters</h4>
            <div className="space-y-2">
              {savedFilters.map((savedFilter) => (
                <div key={savedFilter.id} className="flex items-center justify-between">
                  <button
                    onClick={() => loadSavedFilter(savedFilter)}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    {savedFilter.name}
                  </button>
                  <button
                    onClick={() => {
                      setSavedFilters(savedFilters.filter(sf => sf.id !== savedFilter.id));
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={saveCurrentFilters}
          className="btn btn-outline w-full mt-4"
        >
          Save Current Filters
        </button>
      </div>
    </div>
  );
}

export default FiltersPanel;