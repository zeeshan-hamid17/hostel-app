import { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, MessageCircle, Star, MapPin, Phone, Calendar, Users, Shield, TrendingUp, AlertCircle } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

function EnhancedAIChat({ user, universityId, context, isOpen = false, onClose }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentStep, setCurrentStep] = useState('initial');
  const [questionnaire, setQuestionnaire] = useState({
    budgetMin: '',
    budgetMax: '',
    moveInDate: '',
    shared: null,
    genderPref: '',
    lifestyleTags: []
  });
  const [typedQuery, setTypedQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [confidenceScore, setConfidenceScore] = useState(0);
  const [followUpQuestions, setFollowUpQuestions] = useState([]);
  const [provenance, setProvenance] = useState([]);
  const messagesEndRef = useRef(null);
  const { user: currentUser } = useUser();

  const lifestyleOptions = [
    'Quiet Study', 'Social', 'Sports', 'Religious', 'International', 'Graduate', 'Undergraduate'
  ];

  const budgetRanges = [
    { label: 'Under 15,000 PKR', value: [0, 15000] },
    { label: '15,000 - 25,000 PKR', value: [15000, 25000] },
    { label: '25,000 - 35,000 PKR', value: [25000, 35000] },
    { label: '35,000 - 50,000 PKR', value: [35000, 50000] },
    { label: 'Over 50,000 PKR', value: [50000, 999999] }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInitialQuestionnaire = () => {
    if (Object.values(questionnaire).some(val => 
      val === '' || val === null || (Array.isArray(val) && val.length === 0)
    )) {
      return;
    }

    setCurrentStep('processing');
    setIsLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      generateSuggestions();
      setCurrentStep('suggestions');
      setIsLoading(false);
    }, 2000);
  };

  const generateSuggestions = () => {
    // Mock AI suggestions - in real app, this would come from AI backend
    const mockSuggestions = [
      {
        id: 'hostel1',
        name: 'Green Valley Hostel',
        thumbnailUrl: '/api/hostels/1/thumbnail',
        price: '25,000 PKR/month',
        distanceKm: 0.8,
        shortSummary: 'Premium shared accommodation with 24/7 security, CCTV cameras, and dedicated study areas. Located in a safe neighborhood with easy access to university.',
        verificationBadges: ['verified-owner', 'safety-checked', 'photo-verified'],
        compatibilityScore: 95,
        listingPath: '/hostel/1'
      },
      {
        id: 'hostel2',
        name: 'Student Haven',
        thumbnailUrl: '/api/hostels/2/thumbnail',
        price: '18,000 PKR/month',
        distanceKm: 1.2,
        shortSummary: 'Affordable shared rooms with basic amenities. Clean environment and friendly atmosphere. Good for budget-conscious students.',
        verificationBadges: ['verified-owner', 'basic-verified'],
        compatibilityScore: 78,
        listingPath: '/hostel/2'
      },
      {
        id: 'hostel3',
        name: 'University Plaza',
        thumbnailUrl: '/api/hostels/3/thumbnail',
        price: '32,000 PKR/month',
        distanceKm: 0.5,
        shortSummary: 'Luxury private rooms with premium facilities. Includes gym access, cafeteria, and study lounges. Perfect for students who prefer privacy.',
        verificationBadges: ['verified-owner', 'premium-verified', 'safety-checked'],
        compatibilityScore: 88,
        listingPath: '/hostel/3'
      }
    ];

    setSuggestions(mockSuggestions);
    setConfidenceScore(87);
    setProvenance([
      'Based on your budget range (25,000-35,000 PKR)',
      'Proximity to university (within 1.5km)',
      'Shared accommodation preference',
      'Safety requirements (female student)'
    ]);
  };

  const handleTypedQuery = () => {
    if (!typedQuery.trim()) return;
    
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: 'user',
      content: typedQuery,
      timestamp: new Date()
    }]);
    
    setTypedQuery('');
    setIsLoading(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'ai',
        content: "I understand you're looking for a hostel. Let me ask a few questions to find the best matches for you.",
        timestamp: new Date(),
        followUpQuestions: [
          { key: 'budget', label: 'What\'s your monthly budget?', type: 'select', options: budgetRanges.map(b => b.label) },
          { key: 'moveInDate', label: 'When do you plan to move in?', type: 'date' },
          { key: 'shared', label: 'Do you prefer shared or private rooms?', type: 'radio', options: ['Shared', 'Private', 'Either'] }
        ]
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setFollowUpQuestions(aiResponse.followUpQuestions);
      setIsLoading(false);
    }, 1500);
  };

  const handleFollowUpAnswer = (questionKey, answer) => {
    setQuestionnaire(prev => ({ ...prev, [questionKey]: answer }));
    
    // Add user answer to chat
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: 'user',
      content: answer,
      timestamp: new Date()
    }]);
    
    // Generate new suggestions if we have enough info
    if (Object.values(questionnaire).every(val => val !== '' && val !== null)) {
      generateSuggestions();
      setCurrentStep('suggestions');
    }
  };

  const handleEscalateToHuman = () => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: 'system',
      content: 'You\'ve been connected to a human support representative. They will assist you shortly.',
      timestamp: new Date()
    }]);
  };

  const renderQuestionnaire = () => {
    return (
      <div className="space-y-4">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Let me find the perfect hostel for you
          </h3>
          <p className="text-sm text-gray-600">
            Answer a few questions to get personalized recommendations
          </p>
        </div>

        <div className="space-y-4">
          {/* Budget Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly Budget Range
            </label>
            <select
              value={`${questionnaire.budgetMin}-${questionnaire.budgetMax}`}
              onChange={(e) => {
                const [min, max] = e.target.value.split('-').map(Number);
                setQuestionnaire(prev => ({ ...prev, budgetMin: min, budgetMax: max }));
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select budget range</option>
              {budgetRanges.map((range, index) => (
                <option key={index} value={`${range.value[0]}-${range.value[1]}`}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Move-in Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              When do you plan to move in?
            </label>
            <input
              type="date"
              value={questionnaire.moveInDate}
              onChange={(e) => setQuestionnaire(prev => ({ ...prev, moveInDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Room Type Preference */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Room Type Preference
            </label>
            <div className="flex space-x-4">
              {['Shared', 'Private', 'Either'].map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="radio"
                    name="shared"
                    value={option}
                    checked={questionnaire.shared === option}
                    onChange={(e) => setQuestionnaire(prev => ({ ...prev, shared: e.target.value }))}
                    className="mr-2 text-primary-600 focus:ring-primary-500"
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>

          {/* Gender Preference */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gender Preference
            </label>
            <select
              value={questionnaire.genderPref}
              onChange={(e) => setQuestionnaire(prev => ({ ...prev, genderPref: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Select preference</option>
              <option value="male">Male only</option>
              <option value="female">Female only</option>
              <option value="mixed">Mixed</option>
              <option value="any">Any</option>
            </select>
          </div>

          {/* Lifestyle Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lifestyle Preferences (select all that apply)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {lifestyleOptions.map((tag) => (
                <label key={tag} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={questionnaire.lifestyleTags.includes(tag)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setQuestionnaire(prev => ({
                          ...prev,
                          lifestyleTags: [...prev.lifestyleTags, tag]
                        }));
                      } else {
                        setQuestionnaire(prev => ({
                          ...prev,
                          lifestyleTags: prev.lifestyleTags.filter(t => t !== tag)
                        }));
                      }
                    }}
                    className="mr-2 text-primary-600 focus:ring-primary-500"
                  />
                  {tag}
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={handleInitialQuestionnaire}
            disabled={Object.values(questionnaire).some(val => 
              val === '' || val === null || (Array.isArray(val) && val.length === 0)
            )}
            className="w-full px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Find My Perfect Hostel
          </button>
        </div>
      </div>
    );
  };

  const renderSuggestions = () => {
    return (
      <div className="space-y-4">
        {/* Confidence Score */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-800">AI Confidence Score</span>
            <span className="text-lg font-bold text-blue-600">{confidenceScore}%</span>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${confidenceScore}%` }}
            ></div>
          </div>
          {confidenceScore < 70 && (
            <div className="mt-2 flex items-center text-sm text-blue-700">
              <AlertCircle className="w-4 h-4 mr-1" />
              Low confidence - consider talking to human support
            </div>
          )}
        </div>

        {/* Provenance */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">How I found these results:</h4>
          <ul className="text-xs text-gray-600 space-y-1">
            {provenance.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-primary-500 mr-2">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Hostel Suggestions */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Top {suggestions.length} Recommendations
          </h3>
          
          {suggestions.map((hostel, index) => (
            <div key={hostel.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <div className="flex items-start space-x-4">
                {/* Thumbnail */}
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0"></div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{hostel.name}</h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">{hostel.distanceKm}km away</span>
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-sm font-medium text-green-600">
                          {hostel.compatibilityScore}%
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{hostel.shortSummary}</p>
                  
                  {/* Verification Badges */}
                  <div className="flex items-center space-x-2 mb-3">
                    {hostel.verificationBadges.map((badge) => (
                      <span key={badge} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full flex items-center">
                        <Shield className="w-3 h-3 mr-1" />
                        {badge.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                  
                  {/* Price and Actions */}
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary-600">{hostel.price}</span>
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 text-sm bg-primary-500 text-white rounded hover:bg-primary-600 transition-colors">
                        View Details
                      </button>
                      <button className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors">
                        Message Owner
                      </button>
                      <button className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
                        Schedule Tour
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Escalate Option */}
        <div className="text-center">
          <button
            onClick={handleEscalateToHuman}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
          >
            Not satisfied? Talk to human support
          </button>
        </div>
      </div>
    );
  };

  const renderChat = () => {
    return (
      <div className="space-y-4">
        {/* Messages */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-3 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary-500 text-white'
                    : message.type === 'ai'
                    ? 'bg-gray-100 text-gray-900'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                
                {/* Follow-up questions for AI messages */}
                {message.followUpQuestions && (
                  <div className="mt-3 space-y-2">
                    {message.followUpQuestions.map((question, index) => (
                      <div key={index} className="space-y-2">
                        <p className="text-xs font-medium">{question.label}</p>
                        {question.type === 'select' && (
                          <select
                            onChange={(e) => handleFollowUpAnswer(question.key, e.target.value)}
                            className="w-full text-xs p-1 border rounded"
                          >
                            <option value="">Select...</option>
                            {question.options.map((option) => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        )}
                        {question.type === 'radio' && (
                          <div className="space-y-1">
                            {question.options.map((option) => (
                              <label key={option} className="flex items-center text-xs">
                                <input
                                  type="radio"
                                  name={question.key}
                                  value={option}
                                  onChange={(e) => handleFollowUpAnswer(question.key, e.target.value)}
                                  className="mr-1"
                                />
                                {option}
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-3 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex space-x-2">
          <input
            type="text"
            value={typedQuery}
            onChange={(e) => setTypedQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleTypedQuery()}
            placeholder="Ask me anything about hostels..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button
            onClick={handleTypedQuery}
            disabled={!typedQuery.trim()}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chat Widget */}
      <div className={`bg-white rounded-lg shadow-xl border border-gray-200 transition-all duration-300 ${
        isExpanded ? 'w-96 h-[600px]' : 'w-80 h-16'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-primary-500 text-white rounded-t-lg">
          <div className="flex items-center space-x-2">
            <Bot className="w-5 h-5" />
            <span className="font-medium">AI Hostel Assistant</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:bg-primary-600 rounded"
            >
              {isExpanded ? '−' : '+'}
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:bg-primary-600 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        {isExpanded && (
          <div className="p-4 h-[520px] overflow-y-auto">
            {currentStep === 'initial' && renderQuestionnaire()}
            {currentStep === 'processing' && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
                <p className="text-gray-600">Finding your perfect hostel...</p>
              </div>
            )}
            {currentStep === 'suggestions' && renderSuggestions()}
            {currentStep === 'chat' && renderChat()}
          </div>
        )}

        {/* Collapsed State */}
        {!isExpanded && (
          <div className="p-4">
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-5 h-5 text-primary-500" />
              <span className="text-sm text-gray-600">Click to chat with AI assistant</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EnhancedAIChat;
