import { createContext, useContext, useState, type ReactNode } from "react";

export type Language = "en" | "hi" | "ur";

export interface Translations {
  lang: Language;
  // Navigation
  nav: {
    dashboard: string;
    announcements: string;
    community: string;
    directory: string;
    emergency: string;
    events: string;
    jobs: string;
    admin: string;
    signIn: string;
    signOut: string;
    myAccount: string;
  };
  // Dashboard
  dashboard: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    findShops: string;
    postRequest: string;
    villageNews: string;
    emergency: string;
    latestAnnouncements: string;
    upcomingEvents: string;
    recentActivity: string;
    viewAll: string;
    noAnnouncements: string;
    noEvents: string;
    noActivity: string;
    directoryListings: string;
    communityPosts: string;
    jobsSchemes: string;
    emergencyContacts: string;
    masjid: string;
  };
  // Announcements
  announcements: {
    title: string;
    subtitle: string;
    all: string;
    panchayat: string;
    electricity: string;
    water: string;
    government_scheme: string;
    school: string;
    general: string;
    urgent: string;
    noAnnouncements: string;
  };
  // Community
  community: {
    title: string;
    subtitle: string;
    submitPost: string;
    submitSuccess: string;
    submitSuccessDesc: string;
    all: string;
    job_needed: string;
    lost_found: string;
    help_request: string;
    opinion: string;
    marriage_event: string;
    news: string;
    noPosts: string;
    authorName: string;
    phone: string;
    postTitle: string;
    content: string;
    category: string;
    submit: string;
    submitting: string;
    pending: string;
    approved: string;
    rejected: string;
  };
  // Directory
  directory: {
    title: string;
    subtitle: string;
    search: string;
    all: string;
    shop: string;
    service: string;
    person: string;
    phone: string;
    address: string;
    workingHours: string;
    mapsLink: string;
    viewMap: string;
    noEntries: string;
    call: string;
  };
  // Emergency
  emergency: {
    title: string;
    subtitle: string;
    doctor: string;
    ambulance: string;
    police: string;
    blood_donor: string;
    electrician: string;
    other: string;
    callNow: string;
    noContacts: string;
  };
  // Events
  events: {
    title: string;
    subtitle: string;
    all: string;
    festival: string;
    meeting: string;
    marriage: string;
    sports: string;
    cultural: string;
    other: string;
    noEvents: string;
    location: string;
  };
  // Jobs
  jobs: {
    title: string;
    subtitle: string;
    all: string;
    job: string;
    govt_scheme: string;
    tuition: string;
    training: string;
    noJobs: string;
    contact: string;
    deadline: string;
  };
  // Admin
  admin: {
    title: string;
    subtitle: string;
    password: string;
    login: string;
    wrongPassword: string;
    posts: string;
    announcements: string;
    directory: string;
    events: string;
    jobs: string;
    emergency: string;
    users: string;
    approve: string;
    reject: string;
    delete: string;
    add: string;
    noItems: string;
    setRole: string;
    roleUser: string;
    roleAdmin: string;
    roleSuperAdmin: string;
    pendingPosts: string;
    manageAnnouncements: string;
    manageDirectory: string;
    manageEvents: string;
    manageJobs: string;
    manageEmergency: string;
    manageUsers: string;
  };
  // Common
  common: {
    loading: string;
    save: string;
    cancel: string;
    close: string;
    edit: string;
    by: string;
    on: string;
    noData: string;
    error: string;
  };
}

const en: Translations = {
  lang: "en",
  nav: {
    dashboard: "Dashboard",
    announcements: "Announcements",
    community: "Community",
    directory: "Directory",
    emergency: "Emergency",
    events: "Events",
    jobs: "Jobs & Education",
    admin: "Admin",
    signIn: "Sign In",
    signOut: "Sign Out",
    myAccount: "My Account",
  },
  dashboard: {
    welcomeTitle: "Welcome to Ekhatha",
    welcomeSubtitle: "The digital home for our village. Find local services, stay updated with panchayat news, and connect with neighbors.",
    findShops: "Find Shops",
    postRequest: "Post Request",
    villageNews: "Village News",
    emergency: "Emergency",
    latestAnnouncements: "Latest Announcements",
    upcomingEvents: "Upcoming Events",
    recentActivity: "Recent Activity",
    viewAll: "View all",
    noAnnouncements: "No recent announcements.",
    noEvents: "No upcoming events.",
    noActivity: "No recent activity.",
    directoryListings: "Directory Listings",
    communityPosts: "Community Posts",
    jobsSchemes: "Jobs & Schemes",
    emergencyContacts: "Emergency Contacts",
    masjid: "Masjid",
  },
  announcements: {
    title: "Announcements",
    subtitle: "Stay updated with village news and panchayat notices",
    all: "All",
    panchayat: "Panchayat",
    electricity: "Electricity",
    water: "Water",
    government_scheme: "Govt Scheme",
    school: "School",
    general: "General",
    urgent: "Urgent",
    noAnnouncements: "No announcements found.",
  },
  community: {
    title: "Community Posts",
    subtitle: "Connect with your neighbors — jobs, lost & found, help requests, and more",
    submitPost: "Submit Post",
    submitSuccess: "Post Submitted!",
    submitSuccessDesc: "Your post has been submitted and will appear after admin approval.",
    all: "All",
    job_needed: "Job Needed",
    lost_found: "Lost & Found",
    help_request: "Help Request",
    opinion: "Opinion",
    marriage_event: "Marriage / Event",
    news: "News",
    noPosts: "No posts found.",
    authorName: "Your Name",
    phone: "Phone (optional)",
    postTitle: "Title",
    content: "Details",
    category: "Category",
    submit: "Submit Post",
    submitting: "Submitting...",
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
  },
  directory: {
    title: "Village Directory",
    subtitle: "Find shops, services and important contacts in Ekhatha",
    search: "Search by name or category...",
    all: "All",
    shop: "Shops",
    service: "Services",
    person: "People",
    phone: "Phone",
    address: "Address",
    workingHours: "Working Hours",
    mapsLink: "Maps",
    viewMap: "View Map",
    noEntries: "No entries found.",
    call: "Call",
  },
  emergency: {
    title: "Emergency Contacts",
    subtitle: "Tap to call immediately in case of emergency",
    doctor: "Doctor",
    ambulance: "Ambulance",
    police: "Police",
    blood_donor: "Blood Donor",
    electrician: "Electrician",
    other: "Other",
    callNow: "Call Now",
    noContacts: "No emergency contacts available.",
  },
  events: {
    title: "Village Events",
    subtitle: "Upcoming festivals, meetings and celebrations in Ekhatha",
    all: "All",
    festival: "Festival",
    meeting: "Meeting",
    marriage: "Marriage",
    sports: "Sports",
    cultural: "Cultural",
    other: "Other",
    noEvents: "No events found.",
    location: "Location",
  },
  jobs: {
    title: "Jobs & Education",
    subtitle: "Government jobs, schemes, tuition teachers and skill training",
    all: "All",
    job: "Jobs",
    govt_scheme: "Govt Schemes",
    tuition: "Tuition",
    training: "Training",
    noJobs: "No listings found.",
    contact: "Contact",
    deadline: "Deadline",
  },
  admin: {
    title: "Admin Panel",
    subtitle: "Manage village portal content",
    password: "Enter admin password",
    login: "Login",
    wrongPassword: "Incorrect password. Try again.",
    posts: "Posts",
    announcements: "Announcements",
    directory: "Directory",
    events: "Events",
    jobs: "Jobs",
    emergency: "Emergency",
    users: "Users",
    approve: "Approve",
    reject: "Reject",
    delete: "Delete",
    add: "Add New",
    noItems: "No items found.",
    setRole: "Set Role",
    roleUser: "User",
    roleAdmin: "Admin",
    roleSuperAdmin: "Super Admin",
    pendingPosts: "Pending Posts",
    manageAnnouncements: "Announcements",
    manageDirectory: "Directory",
    manageEvents: "Events",
    manageJobs: "Jobs",
    manageEmergency: "Emergency",
    manageUsers: "User Management",
  },
  common: {
    loading: "Loading...",
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    edit: "Edit",
    by: "by",
    on: "on",
    noData: "No data available.",
    error: "Something went wrong.",
  },
};

const hi: Translations = {
  lang: "hi",
  nav: {
    dashboard: "होम",
    announcements: "घोषणाएं",
    community: "समुदाय",
    directory: "डायरेक्टरी",
    emergency: "आपातकाल",
    events: "कार्यक्रम",
    jobs: "नौकरी / शिक्षा",
    admin: "एडमिन",
    signIn: "लॉग इन",
    signOut: "लॉग आउट",
    myAccount: "मेरा अकाउंट",
  },
  dashboard: {
    welcomeTitle: "एखठा में आपका स्वागत है",
    welcomeSubtitle: "हमारे गाँव का डिजिटल घर। स्थानीय सेवाएं खोजें, पंचायत समाचार पढ़ें और पड़ोसियों से जुड़ें।",
    findShops: "दुकानें खोजें",
    postRequest: "मदद मांगें",
    villageNews: "गाँव समाचार",
    emergency: "आपातकाल",
    latestAnnouncements: "ताजा घोषणाएं",
    upcomingEvents: "आगामी कार्यक्रम",
    recentActivity: "हाल की गतिविधि",
    viewAll: "सब देखें",
    noAnnouncements: "कोई घोषणा नहीं।",
    noEvents: "कोई आगामी कार्यक्रम नहीं।",
    noActivity: "कोई हाल की गतिविधि नहीं।",
    directoryListings: "डायरेक्टरी",
    communityPosts: "समुदाय पोस्ट",
    jobsSchemes: "नौकरी व योजनाएं",
    emergencyContacts: "आपातकालीन संपर्क",
    masjid: "मस्जिद",
  },
  announcements: {
    title: "घोषणाएं",
    subtitle: "गाँव की खबरें और पंचायत नोटिस पढ़ें",
    all: "सभी",
    panchayat: "पंचायत",
    electricity: "बिजली",
    water: "पानी",
    government_scheme: "सरकारी योजना",
    school: "विद्यालय",
    general: "सामान्य",
    urgent: "जरूरी",
    noAnnouncements: "कोई घोषणा नहीं मिली।",
  },
  community: {
    title: "समुदाय पोस्ट",
    subtitle: "नौकरी, खोई-मिली चीज़, मदद और अन्य जानकारी साझा करें",
    submitPost: "पोस्ट करें",
    submitSuccess: "पोस्ट जमा हो गई!",
    submitSuccessDesc: "आपकी पोस्ट जमा हो गई है। एडमिन की मंजूरी के बाद दिखेगी।",
    all: "सभी",
    job_needed: "नौकरी चाहिए",
    lost_found: "खोया-पाया",
    help_request: "मदद चाहिए",
    opinion: "राय",
    marriage_event: "शादी / कार्यक्रम",
    news: "खबर",
    noPosts: "कोई पोस्ट नहीं मिली।",
    authorName: "आपका नाम",
    phone: "फोन (वैकल्पिक)",
    postTitle: "शीर्षक",
    content: "विवरण",
    category: "श्रेणी",
    submit: "पोस्ट जमा करें",
    submitting: "जमा हो रहा है...",
    pending: "प्रतीक्षारत",
    approved: "स्वीकृत",
    rejected: "अस्वीकृत",
  },
  directory: {
    title: "गाँव डायरेक्टरी",
    subtitle: "एखठा की दुकानें, सेवाएं और जरूरी संपर्क",
    search: "नाम या श्रेणी से खोजें...",
    all: "सभी",
    shop: "दुकानें",
    service: "सेवाएं",
    person: "लोग",
    phone: "फोन",
    address: "पता",
    workingHours: "खुलने का समय",
    mapsLink: "नक्शा",
    viewMap: "नक्शा देखें",
    noEntries: "कोई परिणाम नहीं मिला।",
    call: "कॉल करें",
  },
  emergency: {
    title: "आपातकालीन संपर्क",
    subtitle: "आपातकाल में तुरंत कॉल करें",
    doctor: "डॉक्टर",
    ambulance: "एम्बुलेंस",
    police: "पुलिस",
    blood_donor: "रक्तदाता",
    electrician: "बिजली मिस्त्री",
    other: "अन्य",
    callNow: "अभी कॉल करें",
    noContacts: "कोई आपातकालीन संपर्क नहीं।",
  },
  events: {
    title: "गाँव के कार्यक्रम",
    subtitle: "आगामी त्योहार, बैठकें और समारोह",
    all: "सभी",
    festival: "त्योहार",
    meeting: "बैठक",
    marriage: "विवाह",
    sports: "खेल",
    cultural: "सांस्कृतिक",
    other: "अन्य",
    noEvents: "कोई कार्यक्रम नहीं मिला।",
    location: "स्थान",
  },
  jobs: {
    title: "नौकरी और शिक्षा",
    subtitle: "सरकारी नौकरी, योजनाएं, ट्यूशन और प्रशिक्षण",
    all: "सभी",
    job: "नौकरी",
    govt_scheme: "सरकारी योजना",
    tuition: "ट्यूशन",
    training: "प्रशिक्षण",
    noJobs: "कोई जानकारी नहीं मिली।",
    contact: "संपर्क",
    deadline: "अंतिम तारीख",
  },
  admin: {
    title: "एडमिन पैनल",
    subtitle: "गाँव पोर्टल की सामग्री प्रबंधित करें",
    password: "एडमिन पासवर्ड दर्ज करें",
    login: "लॉग इन",
    wrongPassword: "गलत पासवर्ड। फिर से कोशिश करें।",
    posts: "पोस्ट",
    announcements: "घोषणाएं",
    directory: "डायरेक्टरी",
    events: "कार्यक्रम",
    jobs: "नौकरी",
    emergency: "आपातकाल",
    users: "उपयोगकर्ता",
    approve: "स्वीकृत करें",
    reject: "अस्वीकृत करें",
    delete: "हटाएं",
    add: "नया जोड़ें",
    noItems: "कोई आइटम नहीं मिला।",
    setRole: "भूमिका सेट करें",
    roleUser: "उपयोगकर्ता",
    roleAdmin: "एडमिन",
    roleSuperAdmin: "सुपर एडमिन",
    pendingPosts: "प्रतीक्षारत पोस्ट",
    manageAnnouncements: "घोषणाएं",
    manageDirectory: "डायरेक्टरी",
    manageEvents: "कार्यक्रम",
    manageJobs: "नौकरी",
    manageEmergency: "आपातकाल",
    manageUsers: "उपयोगकर्ता प्रबंधन",
  },
  common: {
    loading: "लोड हो रहा है...",
    save: "सहेजें",
    cancel: "रद्द करें",
    close: "बंद करें",
    edit: "संपादित करें",
    by: "द्वारा",
    on: "को",
    noData: "कोई डेटा उपलब्ध नहीं।",
    error: "कुछ गलत हुआ।",
  },
};

const ur: Translations = {
  lang: "ur",
  nav: {
    dashboard: "ہوم",
    announcements: "اعلانات",
    community: "برادری",
    directory: "ڈائریکٹری",
    emergency: "ہنگامی",
    events: "تقریبات",
    jobs: "ملازمت / تعلیم",
    admin: "ایڈمن",
    signIn: "لاگ ان",
    signOut: "لاگ آؤٹ",
    myAccount: "میرا اکاؤنٹ",
  },
  dashboard: {
    welcomeTitle: "ایکھٹھا میں خوش آمدید",
    welcomeSubtitle: "ہمارے گاؤں کا ڈیجیٹل گھر۔ مقامی خدمات تلاش کریں، پنچایت خبریں پڑھیں اور پڑوسیوں سے جڑیں۔",
    findShops: "دکانیں تلاش کریں",
    postRequest: "مدد مانگیں",
    villageNews: "گاؤں کی خبریں",
    emergency: "ہنگامی",
    latestAnnouncements: "تازہ اعلانات",
    upcomingEvents: "آنے والی تقریبات",
    recentActivity: "حالیہ سرگرمی",
    viewAll: "سب دیکھیں",
    noAnnouncements: "کوئی اعلان نہیں۔",
    noEvents: "کوئی آنے والی تقریب نہیں۔",
    noActivity: "کوئی حالیہ سرگرمی نہیں۔",
    directoryListings: "ڈائریکٹری",
    communityPosts: "برادری پوسٹس",
    jobsSchemes: "ملازمت و اسکیمیں",
    emergencyContacts: "ہنگامی رابطے",
    masjid: "مسجد",
  },
  announcements: {
    title: "اعلانات",
    subtitle: "گاؤں کی خبریں اور پنچایت نوٹس",
    all: "سب",
    panchayat: "پنچایت",
    electricity: "بجلی",
    water: "پانی",
    government_scheme: "سرکاری اسکیم",
    school: "اسکول",
    general: "عام",
    urgent: "فوری",
    noAnnouncements: "کوئی اعلان نہیں ملا۔",
  },
  community: {
    title: "برادری پوسٹس",
    subtitle: "ملازمت، گمشدہ چیز، مدد اور خبریں شیئر کریں",
    submitPost: "پوسٹ کریں",
    submitSuccess: "پوسٹ جمع ہوگئی!",
    submitSuccessDesc: "آپ کی پوسٹ جمع ہوگئی ہے۔ ایڈمن کی منظوری کے بعد نظر آئے گی۔",
    all: "سب",
    job_needed: "ملازمت چاہیے",
    lost_found: "گمشدہ / ملا",
    help_request: "مدد چاہیے",
    opinion: "رائے",
    marriage_event: "شادی / تقریب",
    news: "خبر",
    noPosts: "کوئی پوسٹ نہیں ملی۔",
    authorName: "آپ کا نام",
    phone: "فون (اختیاری)",
    postTitle: "عنوان",
    content: "تفصیل",
    category: "زمرہ",
    submit: "پوسٹ جمع کریں",
    submitting: "جمع ہورہا ہے...",
    pending: "زیرِ التواء",
    approved: "منظور",
    rejected: "مسترد",
  },
  directory: {
    title: "گاؤں ڈائریکٹری",
    subtitle: "ایکھٹھا کی دکانیں، خدمات اور اہم رابطے",
    search: "نام یا زمرے سے تلاش کریں...",
    all: "سب",
    shop: "دکانیں",
    service: "خدمات",
    person: "لوگ",
    phone: "فون",
    address: "پتہ",
    workingHours: "کام کے اوقات",
    mapsLink: "نقشہ",
    viewMap: "نقشہ دیکھیں",
    noEntries: "کوئی نتیجہ نہیں ملا۔",
    call: "کال کریں",
  },
  emergency: {
    title: "ہنگامی رابطے",
    subtitle: "ہنگامی صورت میں فوری کال کریں",
    doctor: "ڈاکٹر",
    ambulance: "ایمبولینس",
    police: "پولیس",
    blood_donor: "خون دینے والا",
    electrician: "بجلی مستری",
    other: "دیگر",
    callNow: "ابھی کال کریں",
    noContacts: "کوئی ہنگامی رابطہ نہیں۔",
  },
  events: {
    title: "گاؤں کی تقریبات",
    subtitle: "آنے والے تہوار، میٹنگیں اور تقریبات",
    all: "سب",
    festival: "تہوار",
    meeting: "میٹنگ",
    marriage: "شادی",
    sports: "کھیل",
    cultural: "ثقافتی",
    other: "دیگر",
    noEvents: "کوئی تقریب نہیں ملی۔",
    location: "مقام",
  },
  jobs: {
    title: "ملازمت اور تعلیم",
    subtitle: "سرکاری ملازمت، اسکیمیں، ٹیوشن اور تربیت",
    all: "سب",
    job: "ملازمت",
    govt_scheme: "سرکاری اسکیم",
    tuition: "ٹیوشن",
    training: "تربیت",
    noJobs: "کوئی اندراج نہیں ملا۔",
    contact: "رابطہ",
    deadline: "آخری تاریخ",
  },
  admin: {
    title: "ایڈمن پینل",
    subtitle: "گاؤں پورٹل کا مواد منظم کریں",
    password: "ایڈمن پاس ورڈ درج کریں",
    login: "لاگ ان",
    wrongPassword: "غلط پاس ورڈ۔ دوبارہ کوشش کریں۔",
    posts: "پوسٹس",
    announcements: "اعلانات",
    directory: "ڈائریکٹری",
    events: "تقریبات",
    jobs: "ملازمت",
    emergency: "ہنگامی",
    users: "صارفین",
    approve: "منظور کریں",
    reject: "مسترد کریں",
    delete: "حذف کریں",
    add: "نیا شامل کریں",
    noItems: "کوئی آئٹم نہیں ملا۔",
    setRole: "کردار مقرر کریں",
    roleUser: "صارف",
    roleAdmin: "ایڈمن",
    roleSuperAdmin: "سپر ایڈمن",
    pendingPosts: "زیرِ التواء پوسٹس",
    manageAnnouncements: "اعلانات",
    manageDirectory: "ڈائریکٹری",
    manageEvents: "تقریبات",
    manageJobs: "ملازمت",
    manageEmergency: "ہنگامی",
    manageUsers: "صارف انتظام",
  },
  common: {
    loading: "لوڈ ہورہا ہے...",
    save: "محفوظ کریں",
    cancel: "منسوخ کریں",
    close: "بند کریں",
    edit: "ترمیم کریں",
    by: "از",
    on: "کو",
    noData: "کوئی ڈیٹا دستیاب نہیں۔",
    error: "کچھ غلط ہوگیا۔",
  },
};

export const TRANSLATIONS: Record<Language, Translations> = { en, hi, ur };

interface LanguageContextValue {
  language: Language;
  setLanguage: (l: Language) => void;
  t: Translations;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "hi",
  setLanguage: () => {},
  t: hi,
  dir: "ltr",
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("ekhatha_lang");
    if (stored && ["en", "hi", "ur"].includes(stored)) return stored as Language;
    return "hi";
  });

  const setLanguage = (l: Language) => {
    localStorage.setItem("ekhatha_lang", l);
    setLanguageState(l);
    document.documentElement.dir = l === "ur" ? "rtl" : "ltr";
    document.documentElement.lang = l;
  };

  const dir = language === "ur" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: TRANSLATIONS[language], dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
