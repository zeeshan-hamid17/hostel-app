import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, Star, Wifi, Car, Utensils, Shield, Heart, MessageCircle, 
  Phone, Calendar, Users, Camera, ChevronLeft, ChevronRight,
  CheckCircle, AlertTriangle, Info, User
} from 'lucide-react';
import ReviewsList from '../components/ReviewsList';

// Mock data for demonstration
const mockHostelData = {
  '1': {
    id: '1',
    name: 'Green Valley Hostel',
    description: 'Modern hostel with excellent facilities located in the heart of university area. Perfect for students looking for comfort and convenience.',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    address: 'Near PU New Campus, Quaid-e-Azam Campus, Lahore',
    distanceKm: 0.8,
    rating: 4.7,
    totalReviews: 45,
    verifiedBadges: ['verified-owner', 'safety-checked', 'photo-verified'],
    owner: {
      name: 'Muhammad Ali',
      phone: '+92 300 1234567',
      verified: true,
      responseRate: '95%',
      responseTime: '2 hours'
    },
    amenities: [
      'AC in all rooms', 'Free WiFi', '24/7 Security', 'Mess Facility',
      'Laundry Service', 'Study Room', 'Common Area', 'Parking',
      'CCTV Surveillance', 'Backup Generator'
    ],
    roomTypes: [
      {
        type: 'Single Room (AC)',
        price: 25000,
        available: 2,
        features: ['Private bathroom', 'Study desk', 'Wardrobe', 'AC']
      },
      {
        type: 'Shared Room (AC)',
        price: 18000,
        available: 4,
        features: ['Shared bathroom', 'Study desk', 'Wardrobe', 'AC']
      },
      {
        type: 'Single Room (Non-AC)',
        price: 20000,
        available: 1,
        features: ['Private bathroom', 'Study desk', 'Wardrobe', 'Fan']
      }
    ],
    rules: [
      'No smoking inside rooms',
      'Visitors allowed till 8 PM',
      'No loud music after 10 PM',
      'Monthly rent in advance'
    ],
    nearbyPlaces: [
      { name: 'PU New Campus', distance: '0.8 km', type: 'University' },
      { name: 'Metro Station', distance: '1.2 km', type: 'Transport' },
      { name: 'Grocery Store', distance: '0.3 km', type: 'Shopping' },
      { name: 'Pharmacy', distance: '0.5 km', type: 'Medical' }
    ]
  }
};

const mockReviews = [
  {
    id: '1',
    userName: 'Fatima K.',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Excellent hostel with great facilities. The owner is very cooperative and the security is top-notch.',
    helpful: 12,
    verified: true
  },
  {
    id: '2',
    userName: 'Ahmed H.',
    rating: 4,
    date: '1 month ago',
    comment: 'Good value for money. Rooms are clean and WiFi is fast. Only issue is parking can be crowded.',
    helpful: 8,
    verified: true
  },
  {
    id: '3',
    userName: 'Aisha M.',
    rating: 5,
    date: '2 months ago',
    comment: 'Perfect location near the university. The mess food is really good and staff is friendly.',
    helpful: 15,
    verified: true
  }
];

function HostelDetail() {
  const { id } = useParams();
  const [hostel, setHostel] = useState(null);
  const [reviews, setReviews] = useState(mockReviews);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [selectedRoomType, setSelectedRoomType] = useState(0);

  useEffect(() => {
    // In a real app, this would be an API call
    const hostelData = mockHostelData[id];
    if (hostelData) {
      setHostel(hostelData);
    }
  }, [id]);

  if (!hostel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading mx-auto mb-4"></div>
          <p className="text-gray-600">Loading hostel details...</p>
        </div>
      </div>
    );
  }

  const getBadgeInfo = (badge) => {
    const badges = {
      'verified-owner': { text: 'Verified Owner', color: 'badge-success', icon: CheckCircle },
      'safety-checked': { text: 'Safety Checked', color: 'badge-success', icon: Shield },
      'photo-verified': { text: 'Photos Verified', color: 'badge-primary', icon: Camera },
    };
    return badges[badge] || { text: badge, color: 'badge-primary', icon: Info };
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % hostel.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + hostel.images.length) % hostel.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-6">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link to="/search" className="text-primary-600 hover:text-primary-700">
            ← Back to search results
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="card overflow-hidden">
              <div className="relative h-96">
                <img
                  src={hostel.images[currentImageIndex]}
                  alt={hostel.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {hostel.images.length}
                </div>

                {/* Save Button */}
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    isSaved 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-4">
                <div className="flex space-x-2 overflow-x-auto">
                  {hostel.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                        index === currentImageIndex ? 'border-primary-500' : 'border-gray-200'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${hostel.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Basic Info */}
            <div className="card">
              <div className="card-body">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{hostel.name}</h1>
                    <div className="flex items-center text-gray-600 mb-4">
                      <MapPin className="w-5 h-5 mr-2" />
                      <span>{hostel.address}</span>
                      <span className="ml-2 text-primary-600">
                        ({hostel.distanceKm} km from university)
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center mb-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-semibold text-lg">{hostel.rating}</span>
                      <span className="text-gray-600 ml-1">({hostel.totalReviews} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Verification Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {hostel.verifiedBadges.map((badge) => {
                    const badgeInfo = getBadgeInfo(badge);
                    const IconComponent = badgeInfo.icon;
                    return (
                      <span key={badge} className={`badge ${badgeInfo.color} flex items-center`}>
                        <IconComponent className="w-4 h-4 mr-1" />
                        {badgeInfo.text}
                      </span>
                    );
                  })}
                </div>

                <p className="text-gray-600 leading-relaxed">
                  {hostel.description}
                </p>
              </div>
            </div>

            {/* Room Types */}
            <div className="card">
              <div className="card-body">
                <h2 className="text-2xl font-semibold mb-4">Available Rooms</h2>
                <div className="space-y-4">
                  {hostel.roomTypes.map((room, index) => (
                    <div
                      key={index}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        selectedRoomType === index 
                          ? 'border-primary-500 bg-primary-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedRoomType(index)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{room.type}</h3>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {room.features.map((feature, idx) => (
                              <span key={idx} className="badge badge-primary">
                                {feature}
                              </span>
                            ))}
                          </div>
                          <p className="text-sm text-gray-600">
                            {room.available} rooms available
                          </p>
                        </div>
                        <div className="text-right ml-4">
                          <div className="text-2xl font-bold text-primary-600">
                            PKR {room.price.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600">per month</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="card">
              <div className="card-body">
                <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {hostel.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Rules & Policies */}
            <div className="card">
              <div className="card-body">
                <h2 className="text-2xl font-semibold mb-4">Rules & Policies</h2>
                <ul className="space-y-2">
                  {hostel.rules.map((rule, index) => (
                    <li key={index} className="flex items-start">
                      <Info className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reviews */}
            <div className="card">
              <div className="card-body">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold">Reviews</h2>
                  <button className="btn btn-outline btn-sm">
                    Write a Review
                  </button>
                </div>

                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                            {review.userName.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center">
                              <span className="font-medium mr-2">{review.userName}</span>
                              {review.verified && (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              )}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <div className="flex mr-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span>{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-2">{review.comment}</p>
                      
                      <button className="text-sm text-gray-500 hover:text-gray-700">
                        Helpful ({review.helpful})
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="card sticky top-24">
              <div className="card-body">
                <h3 className="text-xl font-semibold mb-4">Contact Owner</h3>
                
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <User className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-medium">{hostel.owner.name}</div>
                    <div className="text-sm text-gray-600 flex items-center">
                      {hostel.owner.verified && (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                          Verified Owner
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="text-sm text-gray-600">
                    Response rate: <span className="font-medium">{hostel.owner.responseRate}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Response time: <span className="font-medium">{hostel.owner.responseTime}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setShowContactInfo(true)}
                    className="btn btn-primary w-full"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Express Interest
                  </button>
                  
                  {showContactInfo ? (
                    <a
                      href={`tel:${hostel.owner.phone}`}
                      className="btn btn-outline w-full"
                    >
                      <Phone className="w-4 h-4" />
                      {hostel.owner.phone}
                    </a>
                  ) : (
                    <button
                      onClick={() => setShowContactInfo(true)}
                      className="btn btn-outline w-full"
                    >
                      <Phone className="w-4 h-4" />
                      Show Contact Info
                    </button>
                  )}
                  
                  <button className="btn btn-ghost w-full">
                    <Calendar className="w-4 h-4" />
                    Schedule Visit
                  </button>
                </div>

                <div className="mt-6 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-start">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                    <div className="text-sm text-yellow-800">
                      <strong>Safety Tip:</strong> Always visit the hostel in person and verify all details before making any payments.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Nearby Places */}
            <div className="card">
              <div className="card-body">
                <h3 className="text-xl font-semibold mb-4">Nearby Places</h3>
                <div className="space-y-3">
                  {hostel.nearbyPlaces.map((place, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">{place.name}</div>
                        <div className="text-sm text-gray-600">{place.type}</div>
                      </div>
                      <div className="text-sm text-gray-600">
                        {place.distance}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HostelDetail;