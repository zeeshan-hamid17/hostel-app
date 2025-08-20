import { useState } from 'react';
import { User, Heart, MessageCircle, Bell, Settings, Users, Star } from 'lucide-react';
import RoommateMatcher from '../components/RoommateMatcher';

function Account() {
  const [activeTab, setActiveTab] = useState('profile');

  // Mock user data
  const user = {
    name: 'Ahmed Hassan',
    email: 'ahmed@example.com',
    phone: '+92 300 1234567',
    university: 'University of the Punjab',
    studyYear: '3rd Year',
    department: 'Computer Science'
  };

  const savedListings = [
    {
      id: '1',
      name: 'Green Valley Hostel',
      price: 25000,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
      savedDate: '2 days ago'
    },
    {
      id: '2', 
      name: 'Student Paradise',
      price: 18000,
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=400',
      savedDate: '1 week ago'
    }
  ];

  const chatHistory = [
    {
      id: '1',
      hostelName: 'Green Valley Hostel',
      lastMessage: 'Thank you for your inquiry. The room is still available.',
      timestamp: '2 hours ago',
      unread: true
    },
    {
      id: '2',
      hostelName: 'Elite Residence',
      lastMessage: 'You can visit tomorrow at 2 PM.',
      timestamp: '1 day ago',
      unread: false
    }
  ];

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'saved', label: 'Saved Listings', icon: Heart },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'roommate', label: 'Roommate Finder', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-6 mb-6">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-primary-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{user.name}</h2>
                <p className="text-gray-600">{user.department}, {user.studyYear}</p>
                <p className="text-gray-600">{user.university}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="label">Full Name</label>
                <input type="text" value={user.name} className="input" />
              </div>
              
              <div className="form-group">
                <label className="label">Email</label>
                <input type="email" value={user.email} className="input" />
              </div>
              
              <div className="form-group">
                <label className="label">Phone Number</label>
                <input type="tel" value={user.phone} className="input" />
              </div>
              
              <div className="form-group">
                <label className="label">University</label>
                <select className="input">
                  <option>University of the Punjab</option>
                  <option>LUMS</option>
                  <option>UET Lahore</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="label">Department</label>
                <input type="text" value={user.department} className="input" />
              </div>
              
              <div className="form-group">
                <label className="label">Study Year</label>
                <select className="input">
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option selected>3rd Year</option>
                  <option>4th Year</option>
                  <option>Masters</option>
                  <option>PhD</option>
                </select>
              </div>
            </div>

            <button className="btn btn-primary">
              Update Profile
            </button>
          </div>
        );

      case 'saved':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Saved Listings</h2>
            {savedListings.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No saved listings</h3>
                <p className="text-gray-600">Start browsing hostels and save your favorites</p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedListings.map(listing => (
                  <div key={listing.id} className="card hover:shadow-md transition-shadow">
                    <div className="card-body">
                      <div className="flex items-center space-x-4">
                        <img
                          src={listing.image}
                          alt={listing.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{listing.name}</h3>
                          <p className="text-primary-600 font-medium">
                            PKR {listing.price.toLocaleString()}/month
                          </p>
                          <p className="text-sm text-gray-600">Saved {listing.savedDate}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button className="btn btn-primary btn-sm">
                            View Details
                          </button>
                          <button className="btn btn-outline btn-sm">
                            <Heart className="w-4 h-4 fill-current text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'messages':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Message History</h2>
            {chatHistory.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations</h3>
                <p className="text-gray-600">Start chatting with hostel owners</p>
              </div>
            ) : (
              <div className="space-y-4">
                {chatHistory.map(chat => (
                  <div key={chat.id} className="card hover:shadow-md transition-shadow cursor-pointer">
                    <div className="card-body">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <MessageCircle className="w-6 h-6 text-primary-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{chat.hostelName}</h3>
                            <p className="text-gray-600">{chat.lastMessage}</p>
                            <p className="text-sm text-gray-500">{chat.timestamp}</p>
                          </div>
                        </div>
                        {chat.unread && (
                          <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'roommate':
        return <RoommateMatcher userProfile={user} />;

      case 'notifications':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Notification Settings</h2>
            <div className="space-y-6">
              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">Email Notifications</h3>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span>New matching hostels</span>
                      <input type="checkbox" checked className="form-checkbox" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span>Price alerts</span>
                      <input type="checkbox" checked className="form-checkbox" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span>Owner responses</span>
                      <input type="checkbox" checked className="form-checkbox" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span>Roommate matches</span>
                      <input type="checkbox" className="form-checkbox" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">Push Notifications</h3>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span>New messages</span>
                      <input type="checkbox" checked className="form-checkbox" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span>Booking confirmations</span>
                      <input type="checkbox" checked className="form-checkbox" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span>Verification updates</span>
                      <input type="checkbox" className="form-checkbox" />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Account Settings</h2>
            <div className="space-y-6">
              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">Privacy Settings</h3>
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span>Make profile visible to roommate matcher</span>
                      <input type="checkbox" checked className="form-checkbox" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span>Allow contact from verified owners only</span>
                      <input type="checkbox" className="form-checkbox" />
                    </label>
                    <label className="flex items-center justify-between">
                      <span>Show online status</span>
                      <input type="checkbox" checked className="form-checkbox" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">Account Actions</h3>
                  <div className="space-y-4">
                    <button className="btn btn-outline w-full">
                      Change Password
                    </button>
                    <button className="btn btn-outline w-full">
                      Download My Data
                    </button>
                    <button className="btn btn-outline w-full text-red-600 hover:bg-red-50">
                      Delete Account
                    </button>
                  </div>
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <div className="card-body p-0">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-semibold">Account</h3>
                </div>
                <nav className="p-2">
                  {tabs.map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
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
          <div className="lg:col-span-3">
            <div className="card">
              <div className="card-body">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;