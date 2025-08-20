import { useState, useEffect } from 'react';
import { Star, Filter, Flag, Shield, ThumbsUp, ThumbsDown, AlertTriangle } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

function ReviewsList({ hostelId, canReview = false }) {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [filters, setFilters] = useState({
    rating: 'all',
    safetyTags: [],
    sortBy: 'recent'
  });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [aggregateRating, setAggregateRating] = useState({
    overall: 0,
    safety: 0,
    cleanliness: 0,
    value: 0,
    totalReviews: 0
  });
  const { user } = useUser();

  // Mock reviews data - in real app, fetch from API
  useEffect(() => {
    const mockReviews = [
      {
        id: '1',
        userId: 'user1',
        userName: 'Ahmed K.',
        rating: 5,
        safetyRating: 5,
        cleanlinessRating: 4,
        valueRating: 5,
        comment: 'Excellent hostel! Very safe and clean. The owner is very helpful and the location is perfect for university students.',
        safetyTags: ['well-lit', 'security-guard', 'cctv'],
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
        helpful: 12,
        verified: true,
        safetyConcerns: false
      },
      {
        id: '2',
        userId: 'user2',
        userName: 'Fatima S.',
        rating: 4,
        safetyRating: 4,
        cleanlinessRating: 5,
        valueRating: 4,
        comment: 'Good value for money. Clean rooms and friendly atmosphere. Would recommend for female students.',
        safetyTags: ['female-only', 'well-lit', 'clean'],
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14),
        helpful: 8,
        verified: true,
        safetyConcerns: false
      },
      {
        id: '3',
        userId: 'user3',
        userName: 'Omar R.',
        rating: 3,
        safetyRating: 2,
        cleanlinessRating: 3,
        valueRating: 4,
        comment: 'The location is convenient but there were some safety concerns. The building needs better lighting.',
        safetyTags: ['poor-lighting', 'no-security'],
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
        helpful: 15,
        verified: true,
        safetyConcerns: true
      }
    ];

    setReviews(mockReviews);
    setFilteredReviews(mockReviews);
    
    // Calculate aggregate ratings
    const total = mockReviews.length;
    const overall = mockReviews.reduce((sum, r) => sum + r.rating, 0) / total;
    const safety = mockReviews.reduce((sum, r) => sum + r.safetyRating, 0) / total;
    const cleanliness = mockReviews.reduce((sum, r) => sum + r.cleanlinessRating, 0) / total;
    const value = mockReviews.reduce((sum, r) => sum + r.valueRating, 0) / total;
    
    setAggregateRating({
      overall: Math.round(overall * 10) / 10,
      safety: Math.round(safety * 10) / 10,
      cleanliness: Math.round(cleanliness * 10) / 10,
      value: Math.round(value * 10) / 10,
      totalReviews: total
    });
  }, [hostelId]);

  // Apply filters
  useEffect(() => {
    let filtered = [...reviews];
    
    if (filters.rating !== 'all') {
      filtered = filtered.filter(review => review.rating >= parseInt(filters.rating));
    }
    
    if (filters.safetyTags.length > 0) {
      filtered = filtered.filter(review => 
        filters.safetyTags.some(tag => review.safetyTags.includes(tag))
      );
    }
    
    // Sort reviews
    switch (filters.sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.timestamp - a.timestamp);
        break;
      case 'helpful':
        filtered.sort((a, b) => b.helpful - a.helpful);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'safety':
        filtered.sort((a, b) => b.safetyRating - a.safetyRating);
        break;
    }
    
    setFilteredReviews(filtered);
  }, [reviews, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSafetyTagToggle = (tag) => {
    setFilters(prev => ({
      ...prev,
      safetyTags: prev.safetyTags.includes(tag)
        ? prev.safetyTags.filter(t => t !== tag)
        : [...prev.safetyTags, tag]
    }));
  };

  const handleHelpful = (reviewId, isHelpful) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, helpful: review.helpful + (isHelpful ? 1 : -1) }
        : review
    ));
  };

  const handleReportReview = (reviewId) => {
    // In real app, send report to backend
    console.log('Reported review:', reviewId);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const formatDate = (timestamp) => {
    return timestamp.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const safetyTagLabels = {
    'well-lit': 'Well Lit',
    'security-guard': 'Security Guard',
    'cctv': 'CCTV Cameras',
    'female-only': 'Female Only',
    'clean': 'Clean',
    'poor-lighting': 'Poor Lighting',
    'no-security': 'No Security'
  };

  return (
    <div className="space-y-6">
      {/* Aggregate Rating Summary */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Reviews & Ratings</h3>
          {canReview && (
            <button
              onClick={() => setShowReviewForm(true)}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              Write a Review
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{aggregateRating.overall}</div>
            <div className="flex justify-center mb-1">
              {renderStars(Math.round(aggregateRating.overall))}
            </div>
            <div className="text-sm text-gray-600">Overall</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{aggregateRating.safety}</div>
            <div className="flex justify-center mb-1">
              {renderStars(Math.round(aggregateRating.safety))}
            </div>
            <div className="text-sm text-gray-600">Safety</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{aggregateRating.cleanliness}</div>
            <div className="flex justify-center mb-1">
              {renderStars(Math.round(aggregateRating.cleanliness))}
            </div>
            <div className="text-sm text-gray-600">Cleanliness</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{aggregateRating.value}</div>
            <div className="flex justify-center mb-1">
              {renderStars(Math.round(aggregateRating.value))}
            </div>
            <div className="text-sm text-gray-600">Value</div>
          </div>
        </div>
        
        <div className="text-center mt-4 text-sm text-gray-600">
          Based on {aggregateRating.totalReviews} verified reviews
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h4 className="font-medium text-gray-900">Filter Reviews</h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Rating Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Rating
            </label>
            <select
              value={filters.rating}
              onChange={(e) => handleFilterChange('rating', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4+ Stars</option>
              <option value="3">3+ Stars</option>
            </select>
          </div>
          
          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="recent">Most Recent</option>
              <option value="helpful">Most Helpful</option>
              <option value="rating">Highest Rating</option>
              <option value="safety">Safety First</option>
            </select>
          </div>
          
          {/* Safety Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Safety Features
            </label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(safetyTagLabels).map(([tag, label]) => (
                <button
                  key={tag}
                  onClick={() => handleSafetyTagToggle(tag)}
                  className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                    filters.safetyTags.includes(tag)
                      ? 'bg-primary-500 text-white border-primary-500'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-primary-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            {/* Review Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-600">
                    {review.userName.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-gray-900">{review.userName}</div>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-500">
                      {formatDate(review.timestamp)}
                    </span>
                    {review.verified && (
                      <Shield className="w-4 h-4 text-green-500" title="Verified Stay" />
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleHelpful(review.id, true)}
                  className="flex items-center space-x-1 text-sm text-gray-600 hover:text-green-600"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{review.helpful}</span>
                </button>
                <button
                  onClick={() => handleReportReview(review.id)}
                  className="p-1 text-gray-400 hover:text-red-500"
                  title="Report review"
                >
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Review Content */}
            <div className="mb-4">
              <p className="text-gray-700 mb-3">{review.comment}</p>
              
              {/* Safety Tags */}
              <div className="flex flex-wrap gap-2">
                {review.safetyTags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-1 text-xs rounded-full ${
                      tag.startsWith('poor') || tag.startsWith('no')
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {safetyTagLabels[tag] || tag}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Safety Concern Warning */}
            {review.safetyConcerns && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-red-800">
                    <p className="font-medium">Safety Concern Reported</p>
                    <p>This review mentions safety issues. Please review carefully.</p>
                  </div>
                </div>
              </div>
            )}
            
            {/* Detailed Ratings */}
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-100">
              <div className="text-center">
                <div className="text-sm font-medium text-gray-700">Safety</div>
                <div className="flex justify-center">
                  {renderStars(review.safetyRating)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-700">Cleanliness</div>
                <div className="flex justify-center">
                  {renderStars(review.cleanlinessRating)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-700">Value</div>
                <div className="flex justify-center">
                  {renderStars(review.valueRating)}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filteredReviews.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No reviews match your current filters.
          </div>
        )}
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <ReviewForm
          hostelId={hostelId}
          onClose={() => setShowReviewForm(false)}
          onSubmit={(review) => {
            setReviews(prev => [review, ...prev]);
            setShowReviewForm(false);
          }}
        />
      )}
    </div>
  );
}

export default ReviewsList;
