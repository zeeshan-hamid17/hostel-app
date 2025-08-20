import { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Flag, Phone, Shield, User, Building } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

function MessagingPanel({ conversationId, peerId, isOpen = false, onClose }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [peerInfo, setPeerInfo] = useState(null);
  const messagesEndRef = useRef(null);
  const { user } = useUser();

  // Mock peer info - in real app, fetch from API
  useEffect(() => {
    if (peerId) {
      setPeerInfo({
        id: peerId,
        name: peerId.includes('owner') ? 'Hostel Owner' : 'Student',
        type: peerId.includes('owner') ? 'owner' : 'student',
        avatar: null,
        isVerified: true,
        lastSeen: '2 minutes ago'
      });
    }
  }, [peerId]);

  // Mock messages - in real app, fetch from API
  useEffect(() => {
    if (conversationId) {
      setMessages([
        {
          id: '1',
          senderId: peerId,
          text: 'Hi! I saw your interest in our hostel. When would you like to schedule a visit?',
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
          type: 'text',
          isRead: true
        },
        {
          id: '2',
          senderId: user?.id,
          text: 'Hi! I\'m interested in the shared room. Is it still available for next month?',
          timestamp: new Date(Date.now() - 1000 * 60 * 25),
          type: 'text',
          isRead: true
        },
        {
          id: '3',
          senderId: peerId,
          text: 'Yes, we have availability! The shared room is 25,000 PKR per month. Would you like to see photos?',
          timestamp: new Date(Date.now() - 1000 * 60 * 20),
          type: 'text',
          isRead: true
        }
      ]);
    }
  }, [conversationId, peerId, user?.id]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() && attachments.length === 0) return;

    const message = {
      id: Date.now().toString(),
      senderId: user?.id,
      text: newMessage.trim(),
      timestamp: new Date(),
      type: 'text',
      isRead: false,
      attachments: attachments.length > 0 ? [...attachments] : []
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    setAttachments([]);
    setIsTyping(false);
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const newAttachments = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      type: file.type,
      size: file.size,
      url: URL.createObjectURL(file)
    }));
    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const removeAttachment = (attachmentId) => {
    setAttachments(prev => prev.filter(a => a.id !== attachmentId));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const isOwnMessage = (message) => message.senderId === user?.id;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              {peerInfo?.type === 'owner' ? (
                <Building className="w-5 h-5 text-primary-600" />
              ) : (
                <User className="w-5 h-5 text-primary-600" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{peerInfo?.name}</h3>
              <div className="flex items-center space-x-2">
                {peerInfo?.isVerified && (
                  <Shield className="w-4 h-4 text-green-500" />
                )}
                <span className="text-sm text-gray-500">{peerInfo?.lastSeen}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full"
              title="Report concern"
            >
              <Flag className="w-4 h-4" />
            </button>
            <button
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full"
              title="Call"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full"
            >
              ×
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${isOwnMessage(message) ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  isOwnMessage(message)
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                
                {/* Attachments */}
                {message.attachments && message.attachments.length > 0 && (
                  <div className="mt-2 space-y-2">
                    {message.attachments.map((attachment) => (
                      <div key={attachment.id} className="bg-white bg-opacity-20 rounded p-2">
                        <p className="text-xs truncate">{attachment.name}</p>
                        <p className="text-xs opacity-75">
                          {(attachment.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                
                <p className={`text-xs mt-1 ${
                  isOwnMessage(message) ? 'text-primary-100' : 'text-gray-500'
                }`}>
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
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

        {/* Input Area */}
        <div className="p-4 border-t border-gray-200">
          {/* Attachments Preview */}
          {attachments.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {attachments.map((attachment) => (
                <div key={attachment.id} className="flex items-center space-x-2 bg-gray-100 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-600">{attachment.name}</span>
                  <button
                    onClick={() => removeAttachment(attachment.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            <label className="cursor-pointer p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full">
              <Paperclip className="w-5 h-5" />
              <input
                type="file"
                multiple
                className="hidden"
                onChange={handleFileUpload}
                accept="image/*,.pdf,.doc,.docx"
              />
            </label>
            
            <div className="flex-1">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setIsTyping(true)}
                onBlur={() => setIsTyping(false)}
                placeholder="Type your message..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows="1"
                aria-label="Message input"
              />
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim() && attachments.length === 0}
              className="p-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          
          {/* Safety Notice */}
          <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <Shield className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-yellow-800">
                <p className="font-medium">Safety Reminder:</p>
                <p>Never share personal information like phone numbers or addresses until you've verified the listing and met in person.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MessagingPanel;
