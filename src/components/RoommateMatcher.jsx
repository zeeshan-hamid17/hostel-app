import { useState } from 'react';
import { Users, Star, MessageCircle, Calendar, Coffee, Book, Music, Gamepad2, CheckCircle, ArrowRight, Sparkles, Heart } from 'lucide-react';

const lifestyleIcons = {
  early_bird: Calendar,
  coffee_lover: Coffee,
  studious: Book,
  music_lover: Music,
  gamer: Gamepad2,
};

const lifestyleLabels = {
  early_bird: 'Early Bird',
  coffee_lover: 'Coffee Lover',
  studious: 'Studious',
  music_lover: 'Music Lover',
  gamer: 'Gamer',
};

function RoommateMatcher({ userProfile }) {
  const [questionnaire, setQuestionnaire] = useState({
    studyHabits: '',
    sleepSchedule: '',
    cleanliness: '',
    socialLevel: '',
    smokingTolerance: '',
    guestPolicy: ''
  });
  
  const [showMatches, setShowMatches] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Mock potential matches
  const potentialMatches = [
    {
      id: '1',
      name: 'Sarah K.',
      university: 'PU Lahore',
      department: 'Psychology',
      year: '3rd Year',
      compatibilityScore: 92,
      lifestyleTags: ['early_bird', 'studious', 'coffee_lover'],
      bio: 'Looking for a quiet roommate who values study time and cleanliness. I prefer early mornings and enjoy peaceful study sessions.',
      verified: true,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2', 
      name: 'Fatima M.',
      university: 'PU Lahore',
      department: 'Business',
      year: '2nd Year',
      compatibilityScore: 87,
      lifestyleTags: ['music_lover', 'coffee_lover'],
      bio: 'Friendly person who enjoys occasional social gatherings and good music. I\'m organized and respect quiet hours.',
      verified: true,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      name: 'Aisha R.',
      university: 'UET Lahore',
      department: 'Engineering',
      year: '4th Year',
      compatibilityScore: 83,
      lifestyleTags: ['studious', 'gamer'],
      bio: 'Final year student focused on studies but enjoys gaming in free time. I maintain a clean environment and respect schedules.',
      verified: false,
      avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const questions = [
    {
      key: 'studyHabits',
      question: 'What are your study habits?',
      icon: Book,
      options: [
        { value: 'quiet', label: 'I prefer complete silence', description: 'Need absolute quiet to focus' },
        { value: 'background', label: 'Light background music is fine', description: 'Soft sounds help me concentrate' },
        { value: 'social', label: 'I like group studies sometimes', description: 'Enjoy collaborative learning' },
        { value: 'flexible', label: 'I\'m flexible with noise levels', description: 'Can adapt to different environments' }
      ]
    },
    {
      key: 'sleepSchedule', 
      question: 'What\'s your typical sleep schedule?',
      icon: Calendar,
      options: [
        { value: 'early', label: 'Early to bed, early to rise', description: '9 PM - 6 AM schedule' },
        { value: 'normal', label: 'Normal schedule', description: '11 PM - 7 AM routine' },
        { value: 'late', label: 'Night owl', description: '1 AM - 9 AM pattern' },
        { value: 'irregular', label: 'Irregular schedule', description: 'Varies day to day' }
      ]
    },
    {
      key: 'cleanliness',
      question: 'How important is cleanliness to you?',
      icon: Sparkles,
      options: [
        { value: 'very', label: 'Extremely important', description: 'Spotless environment always' },
        { value: 'important', label: 'Important', description: 'Clean but lived-in is okay' },
        { value: 'moderate', label: 'Moderate', description: 'Some mess is fine occasionally' },
        { value: 'relaxed', label: 'Relaxed', description: 'Mess doesn\'t bother me much' }
      ]
    },
    {
      key: 'socialLevel',
      question: 'How social are you?',
      icon: Users,
      options: [
        { value: 'introvert', label: 'Introvert', description: 'Prefer quiet time alone' },
        { value: 'ambivert', label: 'Ambivert', description: 'Balance of social and alone time' },
        { value: 'social', label: 'Social', description: 'Enjoy frequent interactions' },
        { value: 'extrovert', label: 'Extrovert', description: 'Love being around people' }
      ]
    },
    {
      key: 'smokingTolerance',
      question: 'Smoking tolerance?',
      icon: Heart,
      options: [
        { value: 'none', label: 'No smoking anywhere', description: 'Smoke-free environment only' },
        { value: 'outside', label: 'Smoking outside only', description: 'Smoking permitted outdoors' },
        { value: 'designated', label: 'Smoking in designated areas', description: 'Specific smoking zones okay' },
        { value: 'anywhere', label: 'Don\'t mind smoking anywhere', description: 'Smoking anywhere is fine' }
      ]
    },
    {
      key: 'guestPolicy',
      question: 'Guest policy preference?',
      icon: Users,
      options: [
        { value: 'none', label: 'No guests preferred', description: 'Minimal visitors please' },
        { value: 'rare', label: 'Rare guests with notice', description: 'Occasional visitors with advance notice' },
        { value: 'occasional', label: 'Occasional guests are fine', description: 'Regular visitors welcome' },
        { value: 'frequent', label: 'Frequent guests welcome', description: 'Many visitors are okay' }
      ]
    }
  ];

  const handleQuestionnaireChange = (key, value) => {
    setQuestionnaire(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmitQuestionnaire = () => {
    setShowMatches(true);
  };

  const isQuestionnaireComplete = () => {
    return Object.values(questionnaire).every(value => value !== '');
  };

  const getProgressPercentage = () => {
    const answered = Object.values(questionnaire).filter(value => value !== '').length;
    return (answered / questions.length) * 100;
  };

  if (!showMatches) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
        <div className="container max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mb-6">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your Perfect Roommate
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Answer a few questions about your lifestyle and preferences to discover compatible roommates who share your values.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">
                Progress: {Math.round(getProgressPercentage())}% Complete
              </span>
              <span className="text-sm text-gray-500">
                {Object.values(questionnaire).filter(value => value !== '').length} of {questions.length} questions
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-8">
            {questions.map((q, index) => (
              <div key={q.key} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                      <q.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Question {index + 1}
                      </h3>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        {q.question}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid gap-4">
                    {q.options.map((option) => (
                      <label 
                        key={option.value} 
                        className={`relative flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                          questionnaire[q.key] === option.value
                            ? 'border-primary-500 bg-primary-50 shadow-md'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.key}
                          value={option.value}
                          checked={questionnaire[q.key] === option.value}
                          onChange={(e) => handleQuestionnaireChange(q.key, e.target.value)}
                          className="sr-only"
                        />
                        
                        <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 mr-4 mt-1 flex items-center justify-center ${
                          questionnaire[q.key] === option.value
                            ? 'border-primary-500 bg-primary-500'
                            : 'border-gray-300'
                        }`}>
                          {questionnaire[q.key] === option.value && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 mb-1">
                            {option.label}
                          </div>
                          <div className="text-sm text-gray-600">
                            {option.description}
                          </div>
                        </div>
                        
                        {questionnaire[q.key] === option.value && (
                          <CheckCircle className="w-5 h-5 text-primary-500 ml-3" />
                        )}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Submit Button */}
            <div className="text-center pt-8">
              <button
                onClick={handleSubmitQuestionnaire}
                disabled={!isQuestionnaireComplete()}
                className={`inline-flex items-center px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                  isQuestionnaireComplete()
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Users className="w-5 h-5 mr-3" />
                Find Compatible Roommates
                <ArrowRight className="w-5 h-5 ml-3" />
              </button>
              
              {!isQuestionnaireComplete() && (
                <p className="text-gray-500 mt-3 text-sm">
                  Please answer all questions to continue
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your Perfect Matches
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Based on your preferences, we've found {potentialMatches.length} highly compatible roommates for you.
          </p>
        </div>

        {/* Matches Grid */}
        <div className="grid gap-8 mb-12">
          {potentialMatches.map((match, index) => (
            <div key={match.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="p-8">
                <div className="flex items-start space-x-6 mb-6">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <img
                        src={match.avatar}
                        alt={match.name}
                        className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                      />
                      {match.verified && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                          <CheckCircle className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Profile Info */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-2xl font-bold text-gray-900">{match.name}</h3>
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                        {match.department}
                      </span>
                    </div>
                    <p className="text-gray-600 text-lg mb-1">
                      {match.year} • {match.university}
                    </p>
                    <p className="text-gray-700 leading-relaxed max-w-2xl">
                      {match.bio}
                    </p>
                  </div>

                  {/* Compatibility Score */}
                  <div className="flex-shrink-0 text-center">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-2">
                        <span className="text-2xl font-bold text-white">{match.compatibilityScore}%</span>
                      </div>
                      <div className="text-sm text-gray-600 font-medium">Match</div>
                    </div>
                  </div>
                </div>

                {/* Lifestyle Tags */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {match.lifestyleTags.map((tag) => {
                    const Icon = lifestyleIcons[tag];
                    return (
                      <span 
                        key={tag} 
                        className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full hover:bg-gray-200 transition-colors"
                      >
                        {Icon && <Icon className="w-4 h-4 mr-2 text-primary-600" />}
                        {lifestyleLabels[tag]}
                      </span>
                    );
                  })}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Connect with {match.name}
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-primary-500 hover:text-primary-600 transition-all duration-200">
                    View Full Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center py-12">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-2xl mx-auto">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">That's all for now!</h3>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              We'll notify you when new compatible roommates join the platform. 
              You can also retake the quiz anytime to update your preferences.
            </p>
            <div className="flex space-x-4 justify-center">
              <button 
                onClick={() => setShowMatches(false)}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Retake Quiz
              </button>
              <button className="px-6 py-3 bg-primary-100 text-primary-700 rounded-xl font-semibold hover:bg-primary-200 transition-colors">
                Update Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoommateMatcher;