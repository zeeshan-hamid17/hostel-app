import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';

const quickQuestions = [
  'Find hostels under PKR 20,000',
  'Show me verified hostels near PU Lahore',
  'I need a single room with AC and WiFi',
  'What are the safest hostels for female students?'
];

const mockAIResponses = {
  'Find hostels under PKR 20,000': {
    requestId: '123',
    confidenceScore: 0.9,
    suggestions: [
      {
        id: '2',
        name: 'Student Paradise',
        thumbnailUrl: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=400',
        price: 18000,
        distanceKm: 1.2,
        shortSummary: 'Budget-friendly with all essential amenities',
        verificationBadges: ['verified-owner'],
        compatibilityScore: 85,
        listingPath: '/hostel/2'
      }
    ],
    provenance: ['Budget filter applied', 'Location preference considered']
  }
};

function ChatWidget({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const messagesEndRef = useRef(null);

  const [questionnaire, setQuestionnaire] = useState({
    budgetMin: '',
    budgetMax: '',
    moveInDate: '',
    shared: null,
    genderPref: '',
    lifestyleTags: []
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting
      setTimeout(() => {
        setMessages([{
          id: '1',
          type: 'bot',
          content: `Hi ${user?.name || 'there'}! I'm your AI housing assistant. I can help you find the perfect hostel based on your preferences. Would you like to start with a quick questionnaire or ask me anything directly?`,
          timestamp: new Date(),
          showQuickActions: true
        }]);
      }, 500);
    }
  }, [isOpen, messages.length, user?.name]);

  const handleQuickQuestion = (question) => {
    addMessage('user', question);
    handleAIResponse(question);
  };

  const addMessage = (type, content, extra = {}) => {
    const message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date(),
      ...extra
    };
    setMessages(prev => [...prev, message]);
  };

  const handleAIResponse = async (query) => {
    setIsTyping(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsTyping(false);

    // Mock AI response
    const response = mockAIResponses[query];
    if (response) {
      addMessage('bot', 'I found some great options for you:', {
        suggestions: response.suggestions,
        confidenceScore: response.confidenceScore,
        provenance: response.provenance
      });
    } else {
      addMessage('bot', `I understand you're looking for "${query}". Let me search through our verified hostels and get back to you with the best matches. In the meantime, you can browse our search page or tell me more about your specific requirements.`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    addMessage('user', inputValue);
    const query = inputValue;
    setInputValue('');
    handleAIResponse(query);
  };

  const handleQuestionnaireSubmit = () => {
    setShowQuestionnaire(false);
    addMessage('user', 'Completed preference questionnaire');
    addMessage('bot', 'Perfect! Based on your preferences, I\'ll help you find the most suitable hostels. Let me know what specific questions you have or use the quick actions below.');
  };

  const formatMessage = (message) => {
    if (message.suggestions) {
      return (
        <div>
          <p className="mb-4">{message.content}</p>
          <div className="space-y-3">
            {message.suggestions.map((suggestion, index) => (
              <div key={index} className="border rounded-lg p-3 hover:bg-gray-50">
                <div className="flex items-start space-x-3">
                  <img 
                    src={suggestion.thumbnailUrl} 
                    alt={suggestion.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{suggestion.name}</h4>
                    <p className="text-xs text-gray-600 mb-2">{suggestion.shortSummary}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-primary-600">
                        PKR {suggestion.price.toLocaleString()}
                      </span>
                      <span className="text-gray-500">{suggestion.distanceKm} km away</span>
                    </div>
                    <div className="flex space-x-2 mt-2">
                      <a 
                        href={suggestion.listingPath}
                        className="btn btn-primary btn-sm text-xs px-3 py-1"
                      >
                        View Details
                      </a>
                      <button className="btn btn-outline btn-sm text-xs px-3 py-1">
                        Message Owner
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {message.confidenceScore && (
            <div className="mt-3 text-xs text-gray-500">
              Confidence: {Math.round(message.confidenceScore * 100)}% • 
              Based on: {message.provenance?.join(', ')}
            </div>
          )}
        </div>
      );
    }
    return <p>{message.content}</p>;
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary-500 text-white rounded-full shadow-lg hover:bg-primary-600 transition-all duration-200 flex items-center justify-center ${
          isOpen ? 'scale-0' : 'scale-100'
        }`}
      >
        <MessageCircle className="w-6 h-6" />
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center">
          <Sparkles className="w-3 h-3" />
        </div>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] bg-white rounded-lg shadow-2xl border flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-primary-500 text-white rounded-t-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-400 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium">AI Housing Assistant</h3>
                <p className="text-xs opacity-90">Online • Ready to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-primary-600 p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${
                  message.type === 'user'
                    ? 'bg-primary-500 text-white rounded-lg rounded-br-none'
                    : 'bg-gray-100 text-gray-900 rounded-lg rounded-bl-none'
                } px-3 py-2`}>
                  <div className="flex items-start space-x-2">
                    {message.type === 'bot' && (
                      <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1 text-sm">
                      {formatMessage(message)}
                    </div>
                  </div>
                  
                  {/* Quick Actions */}
                  {message.showQuickActions && (
                    <div className="mt-3 space-y-2">
                      <button
                        onClick={() => setShowQuestionnaire(true)}
                        className="w-full btn btn-sm bg-primary-100 text-primary-700 hover:bg-primary-200"
                      >
                        Start Questionnaire
                      </button>
                      <div className="grid grid-cols-1 gap-1">
                        {quickQuestions.slice(0, 2).map((question, index) => (
                          <button
                            key={index}
                            onClick={() => handleQuickQuestion(question)}
                            className="text-left p-2 text-xs bg-white border rounded hover:bg-gray-50 text-gray-700"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg rounded-bl-none px-3 py-2 flex items-center space-x-2">
                  <Bot className="w-4 h-4" />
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
          <form onSubmit={handleSubmit} className="p-4 border-t">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about hostels, areas, prices..."
                className="flex-1 input text-sm"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="btn btn-primary btn-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Questionnaire Modal */}
      {showQuestionnaire && (
        <div className="fixed inset-0 z-60 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Preference Setup</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Min Budget (PKR)</label>
                    <input
                      type="number"
                      value={questionnaire.budgetMin}
                      onChange={(e) => setQuestionnaire(prev => ({ ...prev, budgetMin: e.target.value }))}
                      className="input"
                      placeholder="15000"
                    />
                  </div>
                  <div>
                    <label className="label">Max Budget (PKR)</label>
                    <input
                      type="number"
                      value={questionnaire.budgetMax}
                      onChange={(e) => setQuestionnaire(prev => ({ ...prev, budgetMax: e.target.value }))}
                      className="input"
                      placeholder="35000"
                    />
                  </div>
                </div>

                <div>
                  <label className="label">Preferred Move-in Date</label>
                  <input
                    type="date"
                    value={questionnaire.moveInDate}
                    onChange={(e) => setQuestionnaire(prev => ({ ...prev, moveInDate: e.target.value }))}
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">Room Preference</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="shared"
                        checked={questionnaire.shared === false}
                        onChange={() => setQuestionnaire(prev => ({ ...prev, shared: false }))}
                        className="mr-2"
                      />
                      Private Room
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="shared"
                        checked={questionnaire.shared === true}
                        onChange={() => setQuestionnaire(prev => ({ ...prev, shared: true }))}
                        className="mr-2"
                      />
                      Shared Room
                    </label>
                  </div>
                </div>

                <div>
                  <label className="label">Gender Preference</label>
                  <select
                    value={questionnaire.genderPref}
                    onChange={(e) => setQuestionnaire(prev => ({ ...prev, genderPref: e.target.value }))}
                    className="input"
                  >
                    <option value="">Select preference</option>
                    <option value="male">Male Only</option>
                    <option value="female">Female Only</option>
                    <option value="mixed">No Preference</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowQuestionnaire(false)}
                  className="btn btn-outline flex-1"
                >
                  Skip
                </button>
                <button
                  onClick={handleQuestionnaireSubmit}
                  className="btn btn-primary flex-1"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatWidget;