import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Shield, Users, MessageCircle, Star, ArrowRight, Search } from 'lucide-react';

const universities = [
  { id: 'pu-lahore', name: 'University of the Punjab', location: 'New Campus, Lahore' },
  { id: 'lums', name: 'LUMS', location: 'DHA, Lahore' },
  { id: 'uet-lahore', name: 'UET Lahore', location: 'GT Road, Lahore' },
  { id: 'lcwu', name: 'Lahore College for Women University', location: 'Jail Road, Lahore' },
  { id: 'gc-lahore', name: 'GC University Lahore', location: 'Katchery Road, Lahore' },
];

function Landing() {
  const [selectedUniversity, setSelectedUniversity] = useState('');
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (selectedUniversity) {
      navigate(`/search?university=${selectedUniversity}`);
    }
  };

  const features = [
    {
      icon: Shield,
      title: 'Verified Listings',
      description: 'Every hostel undergoes multi-step verification including ID checks, location verification, and safety inspections.'
    },
    {
      icon: MapPin,
      title: 'Location-Based Search',
      description: 'Find hostels near your university with accurate distance calculations and transport options.'
    },
    {
      icon: Users,
      title: 'Roommate Matching',
      description: 'Get matched with compatible roommates based on lifestyle preferences and study habits.'
    },
    {
      icon: MessageCircle,
      title: 'AI Assistant',
      description: 'Get personalized recommendations and instant answers to your hostel-related questions.'
    }
  ];

  const testimonials = [
    {
      name: 'Fatima Ahmad',
      university: 'LUMS',
      text: 'Found my perfect hostel in just 2 days! The verification process gave me confidence that it was safe.',
      rating: 5
    },
    {
      name: 'Hassan Ali',
      university: 'UET Lahore',
      text: 'The roommate matching feature helped me find someone with similar study schedules. Great experience!',
      rating: 5
    },
    {
      name: 'Aisha Khan',
      university: 'PU Lahore',
      text: 'The AI assistant understood exactly what I was looking for and suggested perfect options within my budget.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary-50 to-white py-20">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Find Safe, Verified Hostels Near Your{' '}
              <span className="text-primary-600">University</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              HostelHub connects students with trusted, verified accommodations in Lahore. 
              Discover, compare, and book your perfect hostel with confidence.
            </p>

            {/* University Selection */}
            <div className="max-w-md mx-auto mb-8">
              <label htmlFor="university" className="sr-only">
                Choose your university
              </label>
              <select
                id="university"
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
                className="input text-center"
              >
                <option value="">Choose your university</option>
                {universities.map((uni) => (
                  <option key={uni.id} value={uni.id}>
                    {uni.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleGetStarted}
                disabled={!selectedUniversity}
                className="btn btn-primary btn-lg"
              >
                <Search className="w-5 h-5" />
                Start Your Search
              </button>
              <Link to="/owner/new" className="btn btn-outline btn-lg">
                List Your Hostel
              </Link>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              Free to search • No booking fees • Verified listings only
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Students Trust HostelHub
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've built the most comprehensive platform for student accommodation in Lahore
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to find your perfect hostel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Search & Filter</h3>
              <p className="text-gray-600">
                Use our advanced search or chat with our AI assistant to find hostels that match your preferences
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">View & Compare</h3>
              <p className="text-gray-600">
                Browse detailed listings with photos, amenities, reviews, and verified safety information
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Connect & Book</h3>
              <p className="text-gray-600">
                Contact verified owners directly, schedule visits, and secure your perfect hostel
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Students Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="card-body">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.university}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Perfect Hostel?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of students who have found safe, comfortable accommodation through HostelHub
            </p>
            <Link to="/search" className="btn bg-white text-primary-600 hover:bg-gray-50 btn-lg">
              Start Searching Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;