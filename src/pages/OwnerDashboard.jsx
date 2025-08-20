import { useState } from 'react';
import { 
  Home, MessageCircle, BarChart3, Settings, Plus, Eye, 
  Users, Star, DollarSign, TrendingUp, Calendar, MapPin,
  CheckCircle, Clock, AlertTriangle, Camera
} from 'lucide-react';

function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const stats = {
    totalListings: 3,
    activeListings: 2,
    totalViews: 1247,
    totalInquiries: 89,
    averageRating: 4.6,
    monthlyRevenue: 67000
  };

  const listings = [
    {
      id: '1',
      name: 'Green Valley Hostel',
      status: 'active',
      views: 456,
      inquiries: 23,
      rating: 4.7,
      rooms: { total: 20, occupied: 18, available: 2 },
      revenue: 450000,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      name: 'Student Paradise',
      status: 'active',
      views: 342,
      inquiries: 18,
      rating: 4.5,
      rooms: { total: 15, occupied: 12, available: 3 },
      revenue: 216000,
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      name: 'City Center Lodge',
      status: 'pending',
      views: 0,
      inquiries: 0,
      rating: 0,
      rooms: { total: 25, occupied: 0, available: 25 },
      revenue: 0,
      image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const inquiries = [
    {
      id: '1',
      studentName: 'Ahmed Hassan',
      hostelName: 'Green Valley Hostel',
      message: 'Hi, I\'m interested in a single AC room. Is it available for immediate move-in?',
      timestamp: '2 hours ago',
      status: 'unread'
    },
    {
      id: '2',
      studentName: 'Fatima Khan',
      hostelName: 'Student Paradise',
      message: 'Can I schedule a visit this weekend? Also, what are the mess timings?',
      timestamp: '5 hours ago',
      status: 'replied'
    },
    {
      id: '3',
      studentName: 'Hassan Ali',
      hostelName: 'Green Valley Hostel',
      message: 'Is parking available? And what\'s the security deposit amount?',
      timestamp: '1 day ago',
      status: 'unread'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'listings', label: 'My Listings', icon: Home },
    { id: 'inquiries', label: 'Inquiries', icon: MessageCircle },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'rejected': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'pending': return Clock;
      case 'rejected': return AlertTriangle;
      default: return Clock;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="card">
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Total Listings</p>
                      <p className="text-2xl font-bold">{stats.totalListings}</p>
                    </div>
                    <Home className="w-8 h-8 text-primary-500" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Total Views</p>
                      <p className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</p>
                    </div>
                    <Eye className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Inquiries</p>
                      <p className="text-2xl font-bold">{stats.totalInquiries}</p>
                    </div>
                    <MessageCircle className="w-8 h-8 text-green-500" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Average Rating</p>
                      <p className="text-2xl font-bold">{stats.averageRating}</p>
                    </div>
                    <Star className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Monthly Revenue</p>
                      <p className="text-2xl font-bold">PKR {stats.monthlyRevenue.toLocaleString()}</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-purple-500" />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Occupancy Rate</p>
                      <p className="text-2xl font-bold">85%</p>
                    </div>
                    <Users className="w-8 h-8 text-indigo-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <div className="card-body">
                <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm">New inquiry from Ahmed Hassan</p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm">New 5-star review for Green Valley Hostel</p>
                      <p className="text-xs text-gray-500">5 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Eye className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm">Student Paradise reached 300 views</p>
                      <p className="text-xs text-gray-500">1 day ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'listings':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">My Listings</h2>
              <button className="btn btn-primary">
                <Plus className="w-4 h-4" />
                Add New Listing
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {listings.map((listing) => {
                const StatusIcon = getStatusIcon(listing.status);
                return (
                  <div key={listing.id} className="card hover:shadow-md transition-shadow">
                    <div className="relative">
                      <img
                        src={listing.image}
                        alt={listing.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium flex items-center ${getStatusColor(listing.status)}`}>
                        <StatusIcon className="w-4 h-4 mr-1" />
                        {listing.status}
                      </div>
                    </div>

                    <div className="card-body">
                      <h3 className="font-semibold text-xl mb-2">{listing.name}</h3>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-blue-600">{listing.views}</p>
                          <p className="text-xs text-gray-600">Views</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-green-600">{listing.inquiries}</p>
                          <p className="text-xs text-gray-600">Inquiries</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-yellow-600">{listing.rating || 'N/A'}</p>
                          <p className="text-xs text-gray-600">Rating</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Occupancy</span>
                          <span>{listing.rooms.occupied}/{listing.rooms.total}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${(listing.rooms.occupied / listing.rooms.total) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-600">Monthly Revenue</p>
                          <p className="font-semibold">PKR {listing.revenue.toLocaleString()}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="btn btn-outline btn-sm">Edit</button>
                          <button className="btn btn-primary btn-sm">View</button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'inquiries':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Student Inquiries</h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {inquiries.filter(i => i.status === 'unread').length} unread
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {inquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className={`card ${inquiry.status === 'unread' ? 'border-l-4 border-l-primary-500' : ''}`}
                >
                  <div className="card-body">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold">{inquiry.studentName}</h4>
                        <p className="text-sm text-gray-600">
                          Interested in: {inquiry.hostelName}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">{inquiry.timestamp}</span>
                        {inquiry.status === 'unread' && (
                          <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">{inquiry.message}</p>
                    
                    <div className="flex space-x-3">
                      <button className="btn btn-primary btn-sm">
                        <MessageCircle className="w-4 h-4" />
                        Reply
                      </button>
                      <button className="btn btn-outline btn-sm">
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Analytics Dashboard</h2>
            
            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">Views Over Time</h3>
                  <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart placeholder - Views trend</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">Inquiry Conversion</h3>
                  <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart placeholder - Conversion rate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Performing Listings */}
            <div className="card">
              <div className="card-body">
                <h3 className="font-semibold mb-4">Top Performing Listings</h3>
                <div className="space-y-4">
                  {listings
                    .filter(l => l.status === 'active')
                    .sort((a, b) => b.views - a.views)
                    .map((listing, index) => (
                      <div key={listing.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center space-x-3">
                          <span className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <span className="font-medium">{listing.name}</span>
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-gray-600">
                          <span>{listing.views} views</span>
                          <span>{listing.inquiries} inquiries</span>
                          <span>{((listing.inquiries / listing.views) * 100).toFixed(1)}% conversion</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Account Settings</h2>

            <div className="card">
              <div className="card-body">
                <h3 className="font-semibold mb-4">Owner Profile</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="label">Full Name</label>
                    <input type="text" className="input" defaultValue="Muhammad Ali" />
                  </div>
                  <div className="form-group">
                    <label className="label">Phone Number</label>
                    <input type="tel" className="input" defaultValue="+92 300 1234567" />
                  </div>
                  <div className="form-group">
                    <label className="label">Email</label>
                    <input type="email" className="input" defaultValue="owner@example.com" />
                  </div>
                  <div className="form-group">
                    <label className="label">CNIC</label>
                    <input type="text" className="input" defaultValue="35202-1234567-8" />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="font-semibold mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <span>Email notifications for new inquiries</span>
                    <input type="checkbox" checked className="form-checkbox" />
                  </label>
                  <label className="flex items-center justify-between">
                    <span>SMS notifications for urgent messages</span>
                    <input type="checkbox" checked className="form-checkbox" />
                  </label>
                  <label className="flex items-center justify-between">
                    <span>Weekly performance reports</span>
                    <input type="checkbox" className="form-checkbox" />
                  </label>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="font-semibold mb-4">Account Actions</h3>
                <div className="space-y-3">
                  <button className="btn btn-outline w-full">
                    Change Password
                  </button>
                  <button className="btn btn-outline w-full">
                    Download Account Data
                  </button>
                  <button className="btn btn-outline w-full text-red-600 hover:bg-red-50">
                    Deactivate Account
                  </button>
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Owner Dashboard</h1>
          <p className="text-gray-600">Manage your hostel listings and track performance</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <div className="card-body p-0">
                <nav className="p-2">
                  {tabs.map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors mb-1 ${
                          activeTab === tab.id
                            ? 'bg-primary-50 text-primary-600'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <Icon className="w-5 h-5 mr-3" />
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-4">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerDashboard;