import { useState } from 'react';
import { 
  Shield, AlertTriangle, CheckCircle, X, Eye, MessageSquare, 
  Users, BarChart3, Flag, Clock, Camera, MapPin, Phone
} from 'lucide-react';
import AdminQueue from '../components/AdminQueue';

function AdminConsole() {
  const [activeTab, setActiveTab] = useState('queue');

  const tabs = [
    { id: 'queue', label: 'Verification Queue', icon: Shield },
    { id: 'flagged', label: 'Flagged Content', icon: Flag },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'analytics', label: 'Platform Analytics', icon: BarChart3 },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'queue':
        return <AdminQueue />;

      case 'flagged':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Flagged Content</h2>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                <span className="text-yellow-800 font-medium">
                  3 items require immediate attention
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="card border-l-4 border-l-red-500">
                <div className="card-body">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-red-700">High Risk: Suspicious Photos</h3>
                      <p className="text-sm text-gray-600">Listing: City Center Lodge</p>
                      <p className="text-sm text-gray-600">Reported by: AI Content Scanner</p>
                    </div>
                    <span className="badge bg-red-100 text-red-700">Critical</span>
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    Photos appear to be stock images with no EXIF data. Multiple similarity matches found with other listings.
                  </p>
                  
                  <div className="flex space-x-3">
                    <button className="btn btn-primary btn-sm">Review Photos</button>
                    <button className="btn btn-outline btn-sm">Contact Owner</button>
                    <button className="btn btn-outline btn-sm text-red-600">Suspend Listing</button>
                  </div>
                </div>
              </div>

              <div className="card border-l-4 border-l-yellow-500">
                <div className="card-body">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-yellow-700">Location Mismatch</h3>
                      <p className="text-sm text-gray-600">Listing: Paradise Hostel</p>
                      <p className="text-sm text-gray-600">Reported by: Geolocation Verification</p>
                    </div>
                    <span className="badge bg-yellow-100 text-yellow-700">Medium</span>
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    Photo EXIF data shows location 5km away from claimed address. Requires manual verification.
                  </p>
                  
                  <div className="flex space-x-3">
                    <button className="btn btn-primary btn-sm">Verify Location</button>
                    <button className="btn btn-outline btn-sm">Request Correction</button>
                  </div>
                </div>
              </div>

              <div className="card border-l-4 border-l-blue-500">
                <div className="card-body">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-blue-700">User Report: Misleading Info</h3>
                      <p className="text-sm text-gray-600">Listing: Green Campus Hostel</p>
                      <p className="text-sm text-gray-600">Reported by: Student User</p>
                    </div>
                    <span className="badge bg-blue-100 text-blue-700">Low</span>
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    "The hostel doesn't have AC in all rooms as advertised. Only some rooms have AC."
                  </p>
                  
                  <div className="flex space-x-3">
                    <button className="btn btn-primary btn-sm">Investigate</button>
                    <button className="btn btn-outline btn-sm">Contact Owner</button>
                    <button className="btn btn-ghost btn-sm">Mark Resolved</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">User Management</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card">
                <div className="card-body text-center">
                  <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">1,247</p>
                  <p className="text-gray-600">Total Students</p>
                </div>
              </div>
              
              <div className="card">
                <div className="card-body text-center">
                  <Shield className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">89</p>
                  <p className="text-gray-600">Verified Owners</p>
                </div>
              </div>
              
              <div className="card">
                <div className="card-body text-center">
                  <Flag className="w-8 h-8 text-red-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">7</p>
                  <p className="text-gray-600">Suspended Accounts</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="font-semibold mb-4">Recent User Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">New student registration</p>
                        <p className="text-sm text-gray-600">Ahmed Hassan from PU Lahore</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">5 min ago</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Shield className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Owner verification completed</p>
                        <p className="text-sm text-gray-600">Muhammad Ali - Green Valley Hostel</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">2 hours ago</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <Flag className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium">Account suspended</p>
                        <p className="text-sm text-gray-600">Fake listing violation - Owner ID: 456</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">1 day ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Platform Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card">
                <div className="card-body text-center">
                  <p className="text-2xl font-bold text-primary-600">156</p>
                  <p className="text-gray-600">Total Listings</p>
                  <p className="text-sm text-green-600">↑ 12% this month</p>
                </div>
              </div>
              
              <div className="card">
                <div className="card-body text-center">
                  <p className="text-2xl font-bold text-blue-600">1,247</p>
                  <p className="text-gray-600">Active Users</p>
                  <p className="text-sm text-green-600">↑ 8% this month</p>
                </div>
              </div>
              
              <div className="card">
                <div className="card-body text-center">
                  <p className="text-2xl font-bold text-green-600">89%</p>
                  <p className="text-gray-600">Verification Rate</p>
                  <p className="text-sm text-green-600">↑ 5% this month</p>
                </div>
              </div>
              
              <div className="card">
                <div className="card-body text-center">
                  <p className="text-2xl font-bold text-purple-600">23</p>
                  <p className="text-gray-600">Avg Response Time (hrs)</p>
                  <p className="text-sm text-red-600">↓ 15% this month</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">User Growth</h3>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart: User registration over time</p>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <div className="card-body">
                  <h3 className="font-semibold mb-4">Verification Pipeline</h3>
                  <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart: Verification status breakdown</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 className="font-semibold mb-4">Top Universities by User Count</h3>
                <div className="space-y-4">
                  {[
                    { name: 'University of the Punjab', users: 456, growth: 12 },
                    { name: 'LUMS', users: 234, growth: 8 },
                    { name: 'UET Lahore', users: 189, growth: 15 },
                    { name: 'LCWU', users: 167, growth: 5 },
                    { name: 'GC University', users: 134, growth: 22 }
                  ].map((uni, index) => (
                    <div key={index} className="flex items-center justify-between py-2">
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <span className="font-medium">{uni.name}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-gray-600">{uni.users} users</span>
                        <span className="text-green-600">+{uni.growth}%</span>
                      </div>
                    </div>
                  ))}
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
          <h1 className="text-3xl font-bold text-gray-900">Admin Console</h1>
          <p className="text-gray-600">Platform management and moderation tools</p>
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

export default AdminConsole;