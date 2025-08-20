import { useState, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';

const languages = {
  en: {
    name: 'English',
    flag: '🇺🇸',
    direction: 'ltr'
  },
  ur: {
    name: 'اردو',
    flag: '🇵🇰',
    direction: 'rtl'
  },
  ar: {
    name: 'العربية',
    flag: '🇸🇦',
    direction: 'rtl'
  }
};

const translations = {
  en: {
    // Navigation
    home: 'Home',
    searchHostels: 'Search Hostels',
    roommateMatcher: 'Roommate Matcher',
    aiChatAssistant: 'AI Chat Assistant',
    account: 'Account',
    dashboard: 'Dashboard',
    listYourHostel: 'List Your Hostel',
    adminConsole: 'Admin Console',
    verificationQueue: 'Verification Queue',
    
    // Common
    search: 'Search',
    filter: 'Filter',
    save: 'Save',
    cancel: 'Cancel',
    submit: 'Submit',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    close: 'Close',
    
    // Search
    searchPlaceholder: 'Search hostels by name, location, or features...',
    selectUniversity: 'Select University',
    allUniversities: 'All Universities',
    budget: 'Budget',
    distance: 'Distance',
    gender: 'Gender',
    roomType: 'Room Type',
    any: 'Any',
    male: 'Male',
    female: 'Female',
    mixed: 'Mixed',
    shared: 'Shared',
    private: 'Private',
    
    // Hostel Details
    price: 'Price',
    rating: 'Rating',
    verified: 'Verified',
    safety: 'Safety',
    cleanliness: 'Cleanliness',
    value: 'Value',
    amenities: 'Amenities',
    location: 'Location',
    contact: 'Contact',
    bookNow: 'Book Now',
    expressInterest: 'Express Interest',
    
    // Reviews
    reviews: 'Reviews',
    writeReview: 'Write a Review',
    overallRating: 'Overall Rating',
    safetyRating: 'Safety Rating',
    cleanlinessRating: 'Cleanliness Rating',
    valueRating: 'Value Rating',
    yourReview: 'Your Review',
    submitReview: 'Submit Review',
    
    // AI Chat
    aiHostelAssistant: 'AI Hostel Assistant',
    findPerfectHostel: 'Find My Perfect Hostel',
    smartSearch: 'Smart Search',
    confidenceScore: 'AI Confidence Score',
    recommendations: 'Recommendations',
    talkToHuman: 'Talk to human support',
    
    // Footer
    forStudents: 'For Students',
    forOwners: 'For Owners',
    supportResources: 'Support & Resources',
    helpCenter: 'Help Center',
    contactUs: 'Contact Us',
    reportIssue: 'Report Issue',
    communityForum: 'Community Forum',
    allRightsReserved: 'All rights reserved'
  },
  
  ur: {
    // Navigation
    home: 'ہوم',
    searchHostels: 'ہاسٹل تلاش کریں',
    roommateMatcher: 'روم میٹ میچر',
    aiChatAssistant: 'اے آئی چیٹ اسسٹنٹ',
    account: 'اکاؤنٹ',
    dashboard: 'ڈیش بورڈ',
    listYourHostel: 'اپنا ہاسٹل لسٹ کریں',
    adminConsole: 'ایڈمن کنسول',
    verificationQueue: 'تصدیق کی قطار',
    
    // Common
    search: 'تلاش',
    filter: 'فلٹر',
    save: 'محفوظ کریں',
    cancel: 'منسوخ کریں',
    submit: 'جمع کریں',
    edit: 'ترمیم',
    delete: 'حذف کریں',
    view: 'دیکھیں',
    close: 'بند کریں',
    
    // Search
    searchPlaceholder: 'نام، مقام یا خصوصیات کے ذریعے ہاسٹل تلاش کریں...',
    selectUniversity: 'یونیورسٹی منتخب کریں',
    allUniversities: 'تمام یونیورسٹیاں',
    budget: 'بجٹ',
    distance: 'فاصلہ',
    gender: 'جنس',
    roomType: 'کمرے کی قسم',
    any: 'کوئی بھی',
    male: 'مرد',
    female: 'خواتین',
    mixed: 'مخلوط',
    shared: 'مشترکہ',
    private: 'نجی',
    
    // Hostel Details
    price: 'قیمت',
    rating: 'درجہ بندی',
    verified: 'تصدیق شدہ',
    safety: 'حفاظت',
    cleanliness: 'صفائی',
    value: 'قیمت',
    amenities: 'سہولیات',
    location: 'مقام',
    contact: 'رابطہ',
    bookNow: 'ابھی بک کریں',
    expressInterest: 'دلچسپی ظاہر کریں',
    
    // Reviews
    reviews: 'تبصرے',
    writeReview: 'تبصرہ لکھیں',
    overallRating: 'کل درجہ بندی',
    safetyRating: 'حفاظت کی درجہ بندی',
    cleanlinessRating: 'صفائی کی درجہ بندی',
    valueRating: 'قیمت کی درجہ بندی',
    yourReview: 'آپ کا تبصرہ',
    submitReview: 'تبصرہ جمع کریں',
    
    // AI Chat
    aiHostelAssistant: 'اے آئی ہاسٹل اسسٹنٹ',
    findPerfectHostel: 'میرا بہترین ہاسٹل تلاش کریں',
    smartSearch: 'ذہین تلاش',
    confidenceScore: 'اے آئی کا اعتماد سکور',
    recommendations: 'تجاویز',
    talkToHuman: 'انسانی مدد سے بات کریں',
    
    // Footer
    forStudents: 'طلباء کے لیے',
    forOwners: 'مالکان کے لیے',
    supportResources: 'مدد اور وسائل',
    helpCenter: 'مدد کا مرکز',
    contactUs: 'ہم سے رابطہ کریں',
    reportIssue: 'مسئلہ رپورٹ کریں',
    communityForum: 'کمیونٹی فورم',
    allRightsReserved: 'تمام حقوق محفوظ ہیں'
  },
  
  ar: {
    // Navigation
    home: 'الرئيسية',
    searchHostels: 'البحث عن النُزُل',
    roommateMatcher: 'مطابق الغرفة',
    aiChatAssistant: 'مساعد الدردشة الذكي',
    account: 'الحساب',
    dashboard: 'لوحة التحكم',
    listYourHostel: 'أضف نُزلك',
    adminConsole: 'كونسول الإدارة',
    verificationQueue: 'قائمة التحقق',
    
    // Common
    search: 'البحث',
    filter: 'الفلتر',
    save: 'حفظ',
    cancel: 'إلغاء',
    submit: 'إرسال',
    edit: 'تعديل',
    delete: 'حذف',
    view: 'عرض',
    close: 'إغلاق',
    
    // Search
    searchPlaceholder: 'البحث عن النُزُل بالاسم أو الموقع أو الميزات...',
    selectUniversity: 'اختر الجامعة',
    allUniversities: 'جميع الجامعات',
    budget: 'الميزانية',
    distance: 'المسافة',
    gender: 'الجنس',
    roomType: 'نوع الغرفة',
    any: 'أي',
    male: 'ذكر',
    female: 'أنثى',
    mixed: 'مختلط',
    shared: 'مشترك',
    private: 'خاص',
    
    // Hostel Details
    price: 'السعر',
    rating: 'التقييم',
    verified: 'متحقق',
    safety: 'الأمان',
    cleanliness: 'النظافة',
    value: 'القيمة',
    amenities: 'المرافق',
    location: 'الموقع',
    contact: 'اتصل',
    bookNow: 'احجز الآن',
    expressInterest: 'أعرب عن اهتمامك',
    
    // Reviews
    reviews: 'التقييمات',
    writeReview: 'اكتب تقييماً',
    overallRating: 'التقييم العام',
    safetyRating: 'تقييم الأمان',
    cleanlinessRating: 'تقييم النظافة',
    valueRating: 'تقييم القيمة',
    yourReview: 'تقييمك',
    submitReview: 'إرسال التقييم',
    
    // AI Chat
    aiHostelAssistant: 'مساعد النُزُل الذكي',
    findPerfectHostel: 'اعثر على نُزلي المثالي',
    smartSearch: 'البحث الذكي',
    confidenceScore: 'درجة ثقة الذكاء الاصطناعي',
    recommendations: 'التوصيات',
    talkToHuman: 'تحدث مع الدعم البشري',
    
    // Footer
    forStudents: 'للطلاب',
    forOwners: 'للمالكين',
    supportResources: 'الدعم والموارد',
    helpCenter: 'مركز المساعدة',
    contactUs: 'اتصل بنا',
    reportIssue: 'الإبلاغ عن مشكلة',
    communityForum: 'منتدى المجتمع',
    allRightsReserved: 'جميع الحقوق محفوظة'
  }
};

function LanguageToggle() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
    applyLanguage(savedLanguage);
  }, []);

  const applyLanguage = (language) => {
    // Set document direction
    document.documentElement.dir = languages[language].direction;
    document.documentElement.lang = language;
    
    // Save preference
    localStorage.setItem('preferredLanguage', language);
    
    // Dispatch custom event for components to listen to
    window.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { language, translations: translations[language] } 
    }));
  };

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
    applyLanguage(language);
    setIsOpen(false);
  };

  const currentLang = languages[currentLanguage];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label={`Current language: ${currentLang.name}`}
      >
        <Globe className="w-4 h-4" />
        <span className="text-lg">{currentLang.flag}</span>
        <span className="hidden sm:block text-sm font-medium">
          {currentLang.name}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="py-2">
            {Object.entries(languages).map(([code, lang]) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-gray-50 transition-colors ${
                  currentLanguage === code ? 'bg-primary-50 text-primary-700' : 'text-gray-700'
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.name}</span>
                {currentLanguage === code && (
                  <div className="ml-auto w-2 h-2 bg-primary-500 rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Hook to use translations in components
export function useTranslation() {
  const [translations, setTranslations] = useState(translations.en);

  useEffect(() => {
    const handleLanguageChange = (event) => {
      setTranslations(event.detail.translations);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    
    // Set initial language
    const currentLang = localStorage.getItem('preferredLanguage') || 'en';
    setTranslations(translations[currentLang]);

    return () => {
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  const t = (key) => {
    return translations[key] || key;
  };

  return { t, translations };
}

export default LanguageToggle;
