import { useState } from 'react';
import { Star, X, Shield, AlertTriangle } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

function ReviewForm({ hostelId, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    rating: 0,
    safetyRating: 0,
    cleanlinessRating: 0,
    valueRating: 0,
    comment: '',
    safetyTags: []
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useUser();

  const safetyTagOptions = [
    { id: 'well-lit', label: 'Well Lit', category: 'positive' },
    { id: 'security-guard', label: 'Security Guard', category: 'positive' },
    { id: 'cctv', label: 'CCTV Cameras', category: 'positive' },
    { id: 'female-only', label: 'Female Only', category: 'positive' },
    { id: 'clean', label: 'Clean', category: 'positive' },
    { id: 'poor-lighting', label: 'Poor Lighting', category: 'negative' },
    { id: 'no-security', label: 'No Security', category: 'negative' },
    { id: 'dirty', label: 'Dirty', category: 'negative' },
    { id: 'noisy', label: 'Noisy', category: 'negative' }
  ];

  const handleRatingChange = (ratingType, value) => {
    setFormData(prev => ({
      ...prev,
      [ratingType]: value
    }));
    
    // Clear error when user selects a rating
    if (errors[ratingType]) {
      setErrors(prev => ({
        ...prev,
        [ratingType]: null
      }));
    }
  };

  const handleSafetyTagToggle = (tagId) => {
    setFormData(prev => ({
      ...prev,
      safetyTags: prev.safetyTags.includes(tagId)
        ? prev.safetyTags.filter(t => t !== tagId)
        : [...prev.safetyTags, tagId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (formData.rating === 0) {
      newErrors.rating = 'Please provide an overall rating';
    }
    
    if (formData.safetyRating === 0) {
      newErrors.safetyRating = 'Please provide a safety rating';
    }
    
    if (formData.cleanlinessRating === 0) {
      newErrors.cleanlinessRating = 'Please provide a cleanliness rating';
    }
    
    if (formData.valueRating === 0) {
      newErrors.valueRating = 'Please provide a value rating';
    }
    
    if (!formData.comment.trim()) {
      newErrors.comment = 'Please provide a review comment';
    } else if (formData.comment.trim().length < 20) {
      newErrors.comment = 'Review must be at least 20 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // In real app, send to backend
      const review = {
        id: Date.now().toString(),
        userId: user?.id,
        userName: user?.name || 'Anonymous',
        ...formData,
        timestamp: new Date(),
        helpful: 0,
        verified: false, // Will be verified after stay confirmation
        safetyConcerns: formData.safetyTags.some(tag => 
          safetyTagOptions.find(opt => opt.id === tag)?.category === 'negative'
        )
      };
      
      onSubmit(review);
    } catch (error) {
      console.error('Error submitting review:', error);
      setErrors({ submit: 'Failed to submit review. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating, ratingType, label) => {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {errors[ratingType] && (
            <span className="text-red-500 ml-2 text-xs">{errors[ratingType]}</span>
          )}
        </label>
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => handleRatingChange(ratingType, star)}
              className="focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
              aria-label={`Rate ${star} stars for ${label.toLowerCase()}`}
            >
              <Star
                className={`w-6 h-6 ${
                  star <= rating
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300 hover:text-yellow-300'
                }`}
              />
            </button>
          ))}
        </div>
        {rating > 0 && (
          <p className="text-sm text-gray-600">
            {rating === 1 && 'Poor'}
            {rating === 2 && 'Fair'}
            {rating === 3 && 'Good'}
            {rating === 4 && 'Very Good'}
            {rating === 5 && 'Excellent'}
          </p>
        )}
      </div>
    );
  };

  const getSafetyTagCategory = (tagId) => {
    return safetyTagOptions.find(opt => opt.id === tagId)?.category || 'neutral';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Write a Review</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            aria-label="Close review form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Overall Rating */}
          {renderStars(formData.rating, 'rating', 'Overall Rating')}

          {/* Detailed Ratings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderStars(formData.safetyRating, 'safetyRating', 'Safety')}
            {renderStars(formData.cleanlinessRating, 'cleanlinessRating', 'Cleanliness')}
            {renderStars(formData.valueRating, 'valueRating', 'Value for Money')}
          </div>

          {/* Safety Tags */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Safety Features & Concerns
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {safetyTagOptions.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => handleSafetyTagToggle(tag.id)}
                  className={`px-3 py-2 text-sm rounded-lg border transition-colors text-left ${
                    formData.safetyTags.includes(tag.id)
                      ? tag.category === 'positive'
                        ? 'bg-green-100 text-green-800 border-green-300'
                        : 'bg-red-100 text-red-800 border-red-300'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500">
              Select all that apply. This helps other students make informed decisions.
            </p>
          </div>

          {/* Review Comment */}
          <div className="space-y-2">
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700">
              Your Review
            </label>
            <textarea
              id="comment"
              value={formData.comment}
              onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
              rows="4"
              className={`w-full px-3 py-2 border rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.comment ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Share your experience with this hostel. What did you like or dislike? Any safety concerns or recommendations?"
              aria-describedby={errors.comment ? 'comment-error' : undefined}
            />
            {errors.comment && (
              <p id="comment-error" className="text-sm text-red-600">
                {errors.comment}
              </p>
            )}
            <p className="text-xs text-gray-500">
              {formData.comment.length}/500 characters minimum
            </p>
          </div>

          {/* Safety Notice */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-yellow-800">
                <p className="font-medium">Important:</p>
                <p>
                  Your review will help other students make safe housing decisions. 
                  Please be honest about any safety concerns or issues you experienced.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">{errors.submit}</p>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Submit Review</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReviewForm;
