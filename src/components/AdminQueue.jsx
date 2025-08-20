import { useState } from 'react';
import { 
  Shield, AlertTriangle, CheckCircle, X, Eye, Camera, MapPin, 
  Phone, User, Clock, ThumbsUp, ThumbsDown, MessageSquare,
  ExternalLink, Flag
} from 'lucide-react';

function AdminQueue() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all'); // all, high, medium, low

  // Mock verification queue data with AI triage
  const queueItems = [
    {
      id: 'ver_001',
      type: 'listing_verification',
      priority: 'high',
      hostelName: 'Paradise Student Lodge',
      ownerName: 'Hassan Ahmed',
      submitDate: '2024-01-15T10:30:00Z',
      aiTriageScore: 0.85,
      signals: {
        imageSimilarity: { count: 3, confidence: 0.9 },
        locationMismatch: { distance: 2.3, confidence: 0.7 },
        idMatch: { confidence: 0.95 },
        phoneVerified: true,
        duplicateCount: 0
      },
      status: 'pending',
      photos: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      documents: {
        idCard: 'cnic_12345.jpg',
        selfie: 'selfie_12345.jpg'
      },
      location: { lat: 31.5204, lng: 74.3587, claimed: 'Near PU Main Campus' },
      notes: []
    },
    {
      id: 'ver_002',
      type: 'id_verification',
      priority: 'medium',
      hostelName: 'Green Valley Hostel',
      ownerName: 'Muhammad Ali',
      submitDate: '2024-01-14T15:45:00Z',
      aiTriageScore: 0.45,
      signals: {
        imageSimilarity: { count: 0, confidence: 0 },
        locationMismatch: { distance: 0.1, confidence: 0.95 },
        idMatch: { confidence: 0.4 },
        phoneVerified: true,
        duplicateCount: 1
      },
      status: 'pending',
      photos: [
        'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      documents: {
        idCard: 'cnic_67890.jpg',
        selfie: 'selfie_67890.jpg'
      },
      location: { lat: 31.5304, lng: 74.3687, claimed: 'Gulberg Area' },
      notes: [
        { admin: 'John Doe', message: 'ID image quality is poor, requested re-submission', timestamp: '2024-01-14T16:00:00Z' }
      ]
    },
    {
      id: 'ver_003',
      type: 'safety_review',
      priority: 'low',
      hostelName: 'City Center Lodge',
      ownerName: 'Fatima Khan',
      submitDate: '2024-01-13T09:15:00Z',
      aiTriageScore: 0.25,
      signals: {
        imageSimilarity: { count: 0, confidence: 0 },
        locationMismatch: { distance: 0.05, confidence: 0.98 },
        idMatch: { confidence: 0.88 },
        phoneVerified: true,
        duplicateCount: 0
      },
      status: 'pending',
      photos: [
        'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      documents: {
        idCard: 'cnic_54321.jpg',
        selfie: 'selfie_54321.jpg'
      },
      location: { lat: 31.5404, lng: 74.3787, claimed: 'Mall Road' },
      notes: []
    }
  ];

  const filteredItems = queueItems.filter(item => {
    if (filter === 'all') return true;
    return item.priority === filter;
  });

  const handleApprove = (itemId) => {
    console.log('Approved item:', itemId);
    // In real app, this would make API call
  };

  const handleReject = (itemId, reason) => {
    console.log('Rejected item:', itemId, 'Reason:', reason);
    // In real app, this would make API call
  };

  const handleRequestInfo = (itemId, message) => {
    console.log('Requested more info for:', itemId, 'Message:', message);
    // In real app, this would make API call
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getAIRiskLevel = (score) => {
    if (score >= 0.7) return { level: 'High Risk', color: 'text-red-600', bgColor: 'bg-red-50' };
    if (score >= 0.4) return { level: 'Medium Risk', color: 'text-yellow-600', bgColor: 'bg-yellow-50' };
    return { level: 'Low Risk', color: 'text-green-600', bgColor: 'bg-green-50' };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Verification Queue</h2>
        
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input w-auto"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
          
          <div className="text-sm text-gray-600">
            {filteredItems.length} items pending review
          </div>
        </div>
      </div>

      {/* Queue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-600">High Priority</p>
              <p className="text-2xl font-bold text-red-700">
                {queueItems.filter(i => i.priority === 'high').length}
              </p>
            </div>
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </div>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600">Medium Priority</p>
              <p className="text-2xl font-bold text-yellow-700">
                {queueItems.filter(i => i.priority === 'medium').length}
              </p>
            </div>
            <Clock className="w-6 h-6 text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600">Low Priority</p>
              <p className="text-2xl font-bold text-green-700">
                {queueItems.filter(i => i.priority === 'low').length}
              </p>
            </div>
            <CheckCircle className="w-6 h-6 text-green-500" />
          </div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600">Avg Response</p>
              <p className="text-2xl font-bold text-blue-700">18h</p>
            </div>
            <Clock className="w-6 h-6 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Queue Items */}
      <div className="space-y-4">
        {filteredItems.map((item) => {
          const riskLevel = getAIRiskLevel(item.aiTriageScore);
          
          return (
            <div key={item.id} className="card hover:shadow-md transition-shadow">
              <div className="card-body">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={item.photos[0]}
                        alt="Hostel preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg">{item.hostelName}</h3>
                      <p className="text-gray-600">Owner: {item.ownerName}</p>
                      <p className="text-sm text-gray-500">
                        Submitted: {new Date(item.submitDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(item.priority)}`}>
                      {item.priority.toUpperCase()}
                    </span>
                    
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${riskLevel.bgColor} ${riskLevel.color}`}>
                      {riskLevel.level}
                    </div>
                  </div>
                </div>

                {/* AI Triage Summary */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium mb-3 flex items-center">
                    <Shield className="w-4 h-4 mr-2" />
                    AI Triage Evidence (Risk Score: {(item.aiTriageScore * 100).toFixed(0)}%)
                  </h4>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Camera className="w-4 h-4 text-gray-500" />
                      <span>
                        Image Similarity: {item.signals.imageSimilarity.count} matches
                        {item.signals.imageSimilarity.count > 0 && (
                          <span className="text-red-600 ml-1">⚠️</span>
                        )}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span>
                        Location: {item.signals.locationMismatch.distance}km delta
                        {item.signals.locationMismatch.distance > 1 && (
                          <span className="text-yellow-600 ml-1">⚠️</span>
                        )}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span>
                        ID Match: {(item.signals.idMatch.confidence * 100).toFixed(0)}%
                        {item.signals.idMatch.confidence < 0.7 && (
                          <span className="text-red-600 ml-1">⚠️</span>
                        )}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span>
                        Phone: {item.signals.phoneVerified ? 'Verified ✓' : 'Not Verified ⚠️'}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Flag className="w-4 h-4 text-gray-500" />
                      <span>
                        Duplicates: {item.signals.duplicateCount}
                        {item.signals.duplicateCount > 0 && (
                          <span className="text-yellow-600 ml-1">⚠️</span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Admin Notes */}
                {item.notes.length > 0 && (
                  <div className="mb-4">
                    <h5 className="font-medium mb-2">Admin Notes</h5>
                    <div className="space-y-2">
                      {item.notes.map((note, index) => (
                        <div key={index} className="bg-blue-50 rounded p-3 text-sm">
                          <p className="text-blue-800">{note.message}</p>
                          <p className="text-blue-600 text-xs mt-1">
                            {note.admin} • {new Date(note.timestamp).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="btn btn-primary btn-sm"
                  >
                    <Eye className="w-4 h-4" />
                    Review Details
                  </button>
                  
                  <button
                    onClick={() => handleApprove(item.id)}
                    className="btn btn-outline btn-sm text-green-600 hover:bg-green-50"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    Approve
                  </button>
                  
                  <button
                    onClick={() => handleReject(item.id, 'Manual review required')}
                    className="btn btn-outline btn-sm text-red-600 hover:bg-red-50"
                  >
                    <ThumbsDown className="w-4 h-4" />
                    Reject
                  </button>
                  
                  <button
                    onClick={() => handleRequestInfo(item.id, 'Please provide clearer photos')}
                    className="btn btn-outline btn-sm text-blue-600 hover:bg-blue-50"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Request Info
                  </button>
                  
                  <a
                    href={`/hostel/${item.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Listing
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Review Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">Detailed Review: {selectedItem.hostelName}</h2>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Photos */}
                <div>
                  <h3 className="font-semibold mb-3">Submitted Photos</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedItem.photos.map((photo, index) => (
                      <img
                        key={index}
                        src={photo}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h3 className="font-semibold mb-3">Verification Documents</h3>
                  <div className="space-y-3">
                    <div className="border rounded-lg p-3">
                      <p className="font-medium">ID Card</p>
                      <p className="text-sm text-gray-600">{selectedItem.documents.idCard}</p>
                      <button className="btn btn-sm btn-outline mt-2">View Document</button>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="font-medium">Selfie with ID</p>
                      <p className="text-sm text-gray-600">{selectedItem.documents.selfie}</p>
                      <button className="btn btn-sm btn-outline mt-2">View Document</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
                <button
                  onClick={() => {
                    handleReject(selectedItem.id, 'Manual review rejected');
                    setSelectedItem(null);
                  }}
                  className="btn btn-outline text-red-600 hover:bg-red-50"
                >
                  Reject
                </button>
                <button
                  onClick={() => {
                    handleRequestInfo(selectedItem.id, 'Additional information needed');
                    setSelectedItem(null);
                  }}
                  className="btn btn-outline"
                >
                  Request More Info
                </button>
                <button
                  onClick={() => {
                    handleApprove(selectedItem.id);
                    setSelectedItem(null);
                  }}
                  className="btn btn-primary"
                >
                  Approve Verification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminQueue;