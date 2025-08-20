import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin, Camera, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import Uploader from '../components/Uploader';
import VerificationWidget from '../components/VerificationWidget';

function OwnerOnboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    hostelName: '',
    description: '',
    address: '',
    location: null,
    photos: [],
    amenities: [],
    roomTypes: [],
    rules: [],
    contact: {
      name: '',
      phone: '',
      email: ''
    }
  });

  const totalSteps = 5;
  const stepTitles = [
    'Basic Information',
    'Location & Photos',
    'Rooms & Amenities',
    'Rules & Policies',
    'Verification'
  ];

  const amenityOptions = [
    'AC', 'WiFi', 'Mess', 'Security', 'Laundry', 'Gym', 'Study Room', 
    'Parking', 'CCTV', 'Backup Power', 'Common Area', 'Kitchen'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleContactChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value
      }
    }));
  };

  const handleAmenityToggle = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const addRoomType = () => {
    setFormData(prev => ({
      ...prev,
      roomTypes: [...prev.roomTypes, { type: '', price: '', capacity: '', features: [] }]
    }));
  };

  const updateRoomType = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      roomTypes: prev.roomTypes.map((room, i) => 
        i === index ? { ...room, [field]: value } : room
      )
    }));
  };

  const removeRoomType = (index) => {
    setFormData(prev => ({
      ...prev,
      roomTypes: prev.roomTypes.filter((_, i) => i !== index)
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Hostel listing submitted for verification! You will be notified once the review is complete.');
    navigate('/owner/dashboard');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="form-group">
              <label className="label">Hostel Name *</label>
              <input
                type="text"
                value={formData.hostelName}
                onChange={(e) => handleInputChange('hostelName', e.target.value)}
                className="input"
                placeholder="Enter your hostel name"
                required
              />
            </div>

            <div className="form-group">
              <label className="label">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="input"
                rows="4"
                placeholder="Describe your hostel, facilities, and what makes it special..."
                required
              />
            </div>

            <div className="form-group">
              <label className="label">Complete Address *</label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="input"
                rows="3"
                placeholder="Enter complete address including landmarks"
                required
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contact Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="label">Your Name *</label>
                  <input
                    type="text"
                    value={formData.contact.name}
                    onChange={(e) => handleContactChange('name', e.target.value)}
                    className="input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="label">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.contact.phone}
                    onChange={(e) => handleContactChange('phone', e.target.value)}
                    className="input"
                    placeholder="+92 300 1234567"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="label">Email</label>
                <input
                  type="email"
                  value={formData.contact.email}
                  onChange={(e) => handleContactChange('email', e.target.value)}
                  className="input"
                  placeholder="your@email.com"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Location Pin</h3>
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">
                  Pin your hostel's exact location on the map
                </p>
                <button className="btn btn-primary">
                  <MapPin className="w-4 h-4" />
                  Set Location on Map
                </button>
                {formData.location && (
                  <p className="text-sm text-green-600 mt-2">
                    ✓ Location set successfully
                  </p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Hostel Photos</h3>
              <Uploader
                maxFiles={10}
                acceptedTypes={['image/jpeg', 'image/png']}
                onUpload={(files) => handleInputChange('photos', files)}
              />
              <p className="text-sm text-gray-600 mt-2">
                Upload at least 5 photos showing rooms, common areas, and exterior
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Room Types & Pricing</h3>
              <div className="space-y-4">
                {formData.roomTypes.map((room, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-medium">Room Type {index + 1}</h4>
                      <button
                        onClick={() => removeRoomType(index)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="form-group">
                        <label className="label">Room Type</label>
                        <input
                          type="text"
                          value={room.type}
                          onChange={(e) => updateRoomType(index, 'type', e.target.value)}
                          className="input"
                          placeholder="e.g. Single AC Room"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label className="label">Monthly Rent (PKR)</label>
                        <input
                          type="number"
                          value={room.price}
                          onChange={(e) => updateRoomType(index, 'price', e.target.value)}
                          className="input"
                          placeholder="25000"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label className="label">Capacity</label>
                        <select
                          value={room.capacity}
                          onChange={(e) => updateRoomType(index, 'capacity', e.target.value)}
                          className="input"
                        >
                          <option value="">Select</option>
                          <option value="1">1 person</option>
                          <option value="2">2 persons</option>
                          <option value="3">3 persons</option>
                          <option value="4">4 persons</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addRoomType}
                  className="btn btn-outline w-full"
                >
                  + Add Room Type
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {amenityOptions.map((amenity) => (
                  <label key={amenity} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.amenities.includes(amenity)}
                      onChange={() => handleAmenityToggle(amenity)}
                      className="mr-2"
                    />
                    <span className="text-sm">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Hostel Rules & Policies</h3>
              <div className="space-y-4">
                <div className="form-group">
                  <label className="label">Visitor Policy</label>
                  <textarea
                    className="input"
                    rows="3"
                    placeholder="e.g. Visitors allowed till 8 PM, proper registration required"
                  />
                </div>

                <div className="form-group">
                  <label className="label">Noise Policy</label>
                  <textarea
                    className="input"
                    rows="2"
                    placeholder="e.g. No loud music after 10 PM"
                  />
                </div>

                <div className="form-group">
                  <label className="label">Payment Terms</label>
                  <textarea
                    className="input"
                    rows="2"
                    placeholder="e.g. Monthly rent in advance, security deposit required"
                  />
                </div>

                <div className="form-group">
                  <label className="label">Other Rules</label>
                  <textarea
                    className="input"
                    rows="3"
                    placeholder="Any other important rules or policies"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">Final Step: Verification</h3>
              <p className="text-gray-600">
                Complete the verification process to build trust with potential students
              </p>
            </div>

            <VerificationWidget 
              ownerProfile={formData.contact}
            />

            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-blue-600 mr-3 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">What happens next?</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Your listing will be reviewed within 24-48 hours</li>
                    <li>• Our team will verify your photos and location</li>
                    <li>• You'll receive email updates on verification status</li>
                    <li>• Once approved, your listing will go live on the platform</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              List Your Hostel
            </h1>
            <p className="text-gray-600">
              Join our platform and connect with students looking for safe accommodation
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {stepTitles.map((title, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index < stepTitles.length - 1 ? 'flex-1' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep > index + 1
                        ? 'bg-green-500 text-white'
                        : currentStep === index + 1
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {currentStep > index + 1 ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < stepTitles.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 ${
                        currentStep > index + 1
                          ? 'bg-green-500'
                          : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <span className="text-sm text-gray-600">
                Step {currentStep} of {totalSteps}: {stepTitles[currentStep - 1]}
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="card">
            <div className="card-body">
              {renderStep()}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="btn btn-outline"
                >
                  Previous
                </button>

                {currentStep === totalSteps ? (
                  <button
                    onClick={handleSubmit}
                    className="btn btn-primary"
                  >
                    Submit for Review
                  </button>
                ) : (
                  <button
                    onClick={nextStep}
                    className="btn btn-primary"
                  >
                    Next Step
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerOnboarding;