import { useState } from 'react';
import { Phone, Camera, MapPin, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

function VerificationWidget({ ownerProfile }) {
  const [verificationState, setVerificationState] = useState({
    phone: { status: 'pending', otp: '', verified: false },
    id: { status: 'pending', captured: false, verified: false },
    location: { status: 'pending', pinned: false, verified: false }
  });

  const [showOTPInput, setShowOTPInput] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const handlePhoneVerification = async () => {
    if (!ownerProfile.phone) {
      alert('Please enter phone number first');
      return;
    }

    setVerificationState(prev => ({
      ...prev,
      phone: { ...prev.phone, status: 'sending' }
    }));

    // Simulate OTP sending
    setTimeout(() => {
      setVerificationState(prev => ({
        ...prev,
        phone: { ...prev.phone, status: 'otp-sent' }
      }));
      setShowOTPInput(true);
    }, 2000);
  };

  const handleOTPVerification = async () => {
    if (!otpCode || otpCode.length !== 6) {
      alert('Please enter valid 6-digit OTP');
      return;
    }

    setVerificationState(prev => ({
      ...prev,
      phone: { ...prev.phone, status: 'verifying' }
    }));

    // Simulate OTP verification
    setTimeout(() => {
      if (otpCode === '123456') { // Mock correct OTP
        setVerificationState(prev => ({
          ...prev,
          phone: { ...prev.phone, status: 'verified', verified: true }
        }));
        setShowOTPInput(false);
      } else {
        setVerificationState(prev => ({
          ...prev,
          phone: { ...prev.phone, status: 'error' }
        }));
        alert('Invalid OTP. Try again.');
      }
    }, 1500);
  };

  const handleIDCapture = () => {
    // In a real app, this would open camera for ID capture
    setVerificationState(prev => ({
      ...prev,
      id: { ...prev.id, status: 'capturing' }
    }));

    setTimeout(() => {
      setVerificationState(prev => ({
        ...prev,
        id: { ...prev.id, status: 'review', captured: true }
      }));
    }, 3000);
  };

  const handleLocationPin = () => {
    // In a real app, this would open map interface
    setVerificationState(prev => ({
      ...prev,
      location: { ...prev.location, status: 'pinning' }
    }));

    setTimeout(() => {
      setVerificationState(prev => ({
        ...prev,
        location: { ...prev.location, status: 'pinned', pinned: true }
      }));
    }, 2000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'review':
      case 'otp-sent':
      case 'pinned':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusText = (type, status) => {
    const statusMap = {
      phone: {
        pending: 'Verify your phone number',
        sending: 'Sending OTP...',
        'otp-sent': 'OTP sent to your phone',
        verifying: 'Verifying OTP...',
        verified: 'Phone verified successfully',
        error: 'Verification failed'
      },
      id: {
        pending: 'Capture your ID and selfie',
        capturing: 'Processing images...',
        review: 'Under review (24-48 hours)',
        verified: 'ID verified successfully',
        error: 'Verification failed'
      },
      location: {
        pending: 'Pin exact location on map',
        pinning: 'Setting location...',
        pinned: 'Location set successfully',
        verified: 'Location verified',
        error: 'Location verification failed'
      }
    };

    return statusMap[type][status] || 'Unknown status';
  };

  return (
    <div className="space-y-6">
      {/* Phone Verification */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Phone className="w-6 h-6 text-gray-600 mr-3" />
            <div>
              <h4 className="font-medium">Phone Verification</h4>
              <p className="text-sm text-gray-600">
                {getStatusText('phone', verificationState.phone.status)}
              </p>
            </div>
          </div>
          {getStatusIcon(verificationState.phone.status)}
        </div>

        {!verificationState.phone.verified && (
          <div className="space-y-3">
            {!showOTPInput ? (
              <button
                onClick={handlePhoneVerification}
                disabled={verificationState.phone.status === 'sending'}
                className="btn btn-primary w-full"
              >
                {verificationState.phone.status === 'sending' ? (
                  <>
                    <div className="loading mr-2"></div>
                    Sending OTP...
                  </>
                ) : (
                  `Send OTP to ${ownerProfile.phone}`
                )}
              </button>
            ) : (
              <div className="space-y-3">
                <div className="form-group">
                  <label className="label">Enter 6-digit OTP</label>
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    maxLength="6"
                    className="input text-center text-lg tracking-widest"
                    placeholder="123456"
                  />
                </div>
                <button
                  onClick={handleOTPVerification}
                  disabled={verificationState.phone.status === 'verifying'}
                  className="btn btn-primary w-full"
                >
                  {verificationState.phone.status === 'verifying' ? (
                    <>
                      <div className="loading mr-2"></div>
                      Verifying...
                    </>
                  ) : (
                    'Verify OTP'
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ID Verification */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Camera className="w-6 h-6 text-gray-600 mr-3" />
            <div>
              <h4 className="font-medium">ID Verification</h4>
              <p className="text-sm text-gray-600">
                {getStatusText('id', verificationState.id.status)}
              </p>
            </div>
          </div>
          {getStatusIcon(verificationState.id.status)}
        </div>

        {!verificationState.id.captured && (
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
              <p className="mb-2"><strong>Required:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>Clear photo of your CNIC (front side)</li>
                <li>Selfie holding your CNIC</li>
                <li>Ensure all text is readable</li>
              </ul>
            </div>
            
            <button
              onClick={handleIDCapture}
              disabled={verificationState.id.status === 'capturing'}
              className="btn btn-primary w-full"
            >
              {verificationState.id.status === 'capturing' ? (
                <>
                  <div className="loading mr-2"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4 mr-2" />
                  Capture ID & Selfie
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Location Verification */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <MapPin className="w-6 h-6 text-gray-600 mr-3" />
            <div>
              <h4 className="font-medium">Location Verification</h4>
              <p className="text-sm text-gray-600">
                {getStatusText('location', verificationState.location.status)}
              </p>
            </div>
          </div>
          {getStatusIcon(verificationState.location.status)}
        </div>

        {!verificationState.location.pinned && (
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
              <p>Pin the exact location of your hostel on the map. This helps students find you easily and verifies your listing authenticity.</p>
            </div>
            
            <button
              onClick={handleLocationPin}
              disabled={verificationState.location.status === 'pinning'}
              className="btn btn-primary w-full"
            >
              {verificationState.location.status === 'pinning' ? (
                <>
                  <div className="loading mr-2"></div>
                  Setting Location...
                </>
              ) : (
                <>
                  <MapPin className="w-4 h-4 mr-2" />
                  Pin Location on Map
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Overall Status */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Verification Progress</h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span>Phone Verification</span>
            <span className={verificationState.phone.verified ? 'text-green-600' : 'text-gray-600'}>
              {verificationState.phone.verified ? '✓ Complete' : 'Pending'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>ID Verification</span>
            <span className={verificationState.id.captured ? 'text-yellow-600' : 'text-gray-600'}>
              {verificationState.id.captured ? '⏳ Under Review' : 'Pending'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Location Verification</span>
            <span className={verificationState.location.pinned ? 'text-green-600' : 'text-gray-600'}>
              {verificationState.location.pinned ? '✓ Complete' : 'Pending'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerificationWidget;