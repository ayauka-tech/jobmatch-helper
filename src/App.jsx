import React, { useState } from 'react';
import { 
  Home, Briefcase, GraduationCap, User, Bell, Search, 
  MapPin, Clock, Star, Building2, CheckCircle, ArrowRight,
  LogOut, TrendingUp, Settings, Mail, Phone
} from 'lucide-react';

// --- ДАННЫЕ И ПЕРЕВОДЫ ---
const translations = {
  ru: {
    welcome: 'Добро пожаловать,',
    home: 'Главная',
    jobs: 'Вакансии',
    grant: 'Грант',
    profile: 'Профиль',
    chooseRole: 'Выберите роль',
    seeker: 'Соискатель',
    graduate: 'Выпускник',
    employer: 'Работодатель',
    seekerDesc: 'Поиск работы по навыкам',
    graduateDesc: 'Работа для оплаты гранта',
    employerDesc: 'Поиск сотрудников',
    continue: 'Продолжить',
    login: 'Вход в аккаунт',
    fullName: 'ФИО',
    email: 'Email',
    password: 'Пароль',
    signIn: 'Войти',
    grantTitle: 'Оплата гранта',
    totalGrant: 'Всего грант',
    paid: 'Оплачено',
    remaining: 'Осталось',
    monthsLeft: 'месяцев осталось',
    howItWorks: 'Как это работает',
    monthlyTarget: 'Ежемесячный платеж',
    coverage: 'Покрытие зарплатой',
    postJob: 'Разместить вакансию',
    findCandidates: 'Найти сотрудников',
    jobTitle: 'Название вакансии',
    salary: 'Зарплата',
    publish: 'Опубликовать',
    logout: 'Выйти',
    allCities: 'Все города',
    allTypes: 'Все типы',
    all: 'Все',
    apply: 'Откликнуться',
    found: 'вакансий найдено',
    quickActions: 'Быстрые действия',
    allJobs: 'Все вакансии',
    nearby: 'Рядом с вами',
    aiRecs: 'AI Рекомендации',
    bySkills: 'По вашим навыкам и городу',
    editProfile: 'Редактировать',
    city: 'Город',
    experience: 'Опыт',
    desiredJob: 'Желаемая работа',
    skills: 'Навыки',
    telegramConnected: 'Telegram подключён'
  },
  kz: {
    welcome: 'Қош келдіңіз,',
    home: 'Басты',
    jobs: 'Жұмыстар',
    grant: 'Грант',
    profile: 'Профиль',
    chooseRole: 'Рөлді таңдаңыз',
    seeker: 'Үміткер',
    graduate: 'Түлек',
    employer: 'Жұмыс беруші',
    seekerDesc: 'Дағдылар бойынша жұмыс',
    graduateDesc: 'Грантты өтеу үшін жұмыс',
    employerDesc: 'Қызметкер іздеу',
    continue: 'Жалғастыру',
    login: 'Аккаунтқа кіру',
    fullName: 'Аты-жөні',
    email: 'Email',
    password: 'Құпия сөз',
    signIn: 'Кіру',
    grantTitle: 'Грантты өтеу',
    totalGrant: 'Барлық грант',
    paid: 'Төленді',
    remaining: 'Қалды',
    monthsLeft: 'ай қалды',
    howItWorks: 'Қалай жұмыс істейді',
    monthlyTarget: 'Айлық төлем',
    coverage: 'Жалақымен жабу',
    postJob: 'Жұмыс орнын жариялау',
    findCandidates: 'Қызметкер іздеу',
    jobTitle: 'Вакансия атауы',
    salary: 'Жалақы',
    publish: 'Жариялау',
    logout: 'Шығу',
    allCities: 'Барлық қалалар',
    allTypes: 'Барлық түрлер',
    all: 'Барлығы',
    apply: 'Өтініш беру',
    found: 'жұмыс табылды',
    quickActions: 'Жылдам әрекеттер',
    allJobs: 'Барлық жұмыстар',
    nearby: 'Жақында',
    aiRecs: 'AI Ұсыныстар',
    bySkills: 'Дағдыларыңыз бен қалаңыз бойынша',
    editProfile: 'Өңдеу',
    city: 'Қала',
    experience: 'Тәжірибе',
    desiredJob: 'Қалаулы жұмыс',
    skills: 'Дағдылар',
    telegramConnected: 'Telegram қосылған'
  },
  en: {
    welcome: 'Welcome,',
    home: 'Home',
    jobs: 'Jobs',
    grant: 'Grant',
    profile: 'Profile',
    chooseRole: 'Choose your role',
    seeker: 'Job Seeker',
    graduate: 'Graduate',
    employer: 'Employer',
    seekerDesc: 'Find jobs matching skills',
    graduateDesc: 'Jobs to repay grant',
    employerDesc: 'Find candidates',
    continue: 'Continue',
    login: 'Sign In',
    fullName: 'Full Name',
    email: 'Email',
    password: 'Password',
    signIn: 'Sign In',
    grantTitle: 'Grant Repayment',
    totalGrant: 'Total Grant',
    paid: 'Paid So Far',
    remaining: 'Remaining',
    monthsLeft: 'months remaining',
    howItWorks: 'How It Works',
    monthlyTarget: 'Monthly Target',
    coverage: 'Salary coverage',
    postJob: 'Post a Job',
    findCandidates: 'Find Candidates',
    jobTitle: 'Job Title',
    salary: 'Salary',
    publish: 'Publish',
    logout: 'Log Out',
    allCities: 'All cities',
    allTypes: 'All types',
    all: 'All',
    apply: 'Apply Now',
    found: 'jobs found',
    quickActions: 'Quick Actions',
    allJobs: 'All Jobs',
    nearby: 'Nearby',
    aiRecs: 'AI Recommendations',
    bySkills: 'By your skills and city',
    editProfile: 'Edit',
    city: 'City',
    experience: 'Experience',
    desiredJob: 'Desired Job',
    skills: 'Skills',
    telegramConnected: 'Telegram Connected'
  }
};

const jobsData = [
  {
    id: 1,
    title: { ru: 'Продавец-консультант', kz: 'Сатушы-кеңесші', en: 'Sales Consultant' },
    company: 'Sulpak',
    location: 'Актау, 15-й мкр',
    experience: { ru: 'Без опыта', kz: 'Тәжірибе жоқ', en: 'No experience' },
    salary: '150 000 – 200 000 ₸',
    type: { ru: 'Полная занятость', kz: 'Толық уақыт', en: 'Full Time' },
    tags: ['Grant', 'Продажи'],
    aiMatch: '92%'
  },
  {
    id: 2,
    title: { ru: 'Младший бухгалтер', kz: 'Кіші бухгалтер', en: 'Junior Accountant' },
    company: 'Kazmunaigas',
    location: 'Актау, Промзона',
    experience: { ru: '1+ год', kz: '1+ жыл', en: '1+ year' },
    salary: '250 000 – 350 000 ₸',
    type: { ru: 'Полная занятость', kz: 'Толық уақыт', en: 'Full Time' },
    tags: ['Grant', 'Финансы'],
    aiMatch: '85%'
  },
  {
    id: 3,
    title: { ru: 'Бариста', kz: 'Бариста', en: 'Barista' },
    company: 'Coffee House',
    location: 'Жанаозен',
    experience: { ru: 'Без опыта', kz: 'Тәжірибе жоқ', en: 'No experience' },
    salary: '120 000 ₸',
    type: { ru: 'Подработка', kz: 'Жартылай жұмыс', en: 'Part Time' },
    tags: ['Сервис'],
    aiMatch: '78%'
  }
];

function App() {
  const [lang, setLang] = useState('ru');
  const [step, setStep] = useState('role');
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  
  const t = translations[lang];

  // --- ЭКРАН 1: ВЫБОР РОЛИ ---
  if (step === 'role') {
    return (
      <div className="min-h-screen bg-blue-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome!</h1>
          <p className="text-gray-500 mb-8">Choose your role to get started</p>
          
          <div className="space-y-4">
            {[
              { id: 'seeker', icon: Briefcase, title: t.seeker, desc: t.seekerDesc, color: 'bg-blue-100 text-blue-600' },
              { id: 'graduate', icon: GraduationCap, title: t.graduate, desc: t.graduateDesc, color: 'bg-orange-100 text-orange-600' },
              { id: 'employer', icon: Building2, title: t.employer, desc: t.employerDesc, color: 'bg-purple-100 text-purple-600' },
            ].map((role) => (
              <button
                key={role.id}
                onClick={() => { setUserRole(role.id); setStep('login'); }}
                className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-gray-100 hover:border-blue-500 transition-all text-left group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${role.color}`}>
                  <role.icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600">{role.title}</h3>
                  <p className="text-sm text-gray-500">{role.desc}</p>
                </div>
              </button>
            ))}
          </div>
          
          <p className="text-center text-gray-400 text-xs mt-8">Made with love by DARA </p>
        </div>
      </div>
    );
  }

  // --- ЭКРАН 2: ВХОД ---
  if (step === 'login') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.login}</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.fullName}</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Нұрберген Аяулым"
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="name@example.com"
                onChange={(e) => setUserEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.password}</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>
            
            <button 
              onClick={() => setStep('app')}
              disabled={!userName}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl mt-4 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t.signIn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- ЭКРАН 3: ГЛАВНОЕ ПРИЛОЖЕНИЕ ---
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* HEADER */}
      <div className="bg-gradient-to-b from-blue-600 to-blue-500 text-white rounded-b-3xl px-5 pt-12 pb-16">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-blue-200 text-sm">{t.welcome}</p>
            <h1 className="text-2xl font-bold">{userName || 'User'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-blue-400/30 p-1 rounded-full">
              {['қаз', 'рус', 'eng'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l === 'қаз' ? 'kz' : l === 'рус' ? 'ru' : 'en')}
                  className={`px-3 py-1 text-xs font-bold rounded-full uppercase ${
                    (l === 'қаз' && lang === 'kz') || (l === 'рус' && lang === 'ru') || (l === 'eng' && lang === 'en')
                      ? 'bg-white text-blue-600'
                      : 'text-white'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="bg-blue-400/30 p-2 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-5 -mt-8">
        
        {/* === ГЛАВНАЯ СТРАНИЦА === */}
        {activeTab === 'home' && (
          <>
            {/* Grant Status Card */}
            {userRole === 'graduate' && (
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-5 text-white mb-4 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 p-2 rounded-xl">✨</div>
                  <div>
                    <h3 className="font-bold">{t.grantTitle}</h3>
                    <p className="text-sm opacity-90">18 {t.monthsLeft}</p>
                  </div>
                </div>
                <button className="text-white/90 text-sm font-medium">Посмотреть →</button>
              </div>
            )}

            {/* Telegram Card */}
            <div className="bg-blue-100 rounded-2xl p-5 mb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-white p-2 rounded-xl">✈️</div>
                <div>
                  <h3 className="font-bold text-gray-900">Подключить Telegram</h3>
                  <p className="text-gray-600 text-sm">Мгновенные уведомления</p>
                </div>
              </div>
              <a href="https://t.me/jobmatch_helper_bot" className="text-blue-600 font-medium text-sm">Подключить →</a>
            </div>

            {/* Quick Actions */}
            <h2 className="font-bold text-gray-900 mb-4">{t.quickActions}</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button 
                onClick={() => setActiveTab('jobs')}
                className="bg-white rounded-2xl p-5 text-left shadow-sm"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">📈</div>
                <h3 className="font-bold text-gray-900">{t.allJobs}</h3>
                <p className="text-gray-500 text-sm">6 позиций</p>
              </button>
              <button className="bg-white rounded-2xl p-5 text-left shadow-sm">
                <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3">📍</div>
                <h3 className="font-bold text-gray-900">{t.nearby}</h3>
                <p className="text-gray-500 text-sm">15-й мкр</p>
              </button>
            </div>

            {/* AI Recommendations */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🤖</span>
              <div>
                <h3 className="font-bold text-gray-900">{t.aiRecs}</h3>
                <p className="text-gray-500 text-sm">{t.bySkills}</p>
              </div>
            </div>

            {/* Preview Jobs */}
            {jobsData.slice(0, 2).map((job) => (
              <div key={job.id} className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
                <h3 className="font-bold text-lg text-gray-900 mb-1">{job.title[lang]}</h3>
                <p className="text-gray-500 text-sm mb-3">{job.company}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold">{job.salary}</span>
                  <span className="bg-blue-100 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">AI: {job.aiMatch}</span>
                </div>
              </div>
            ))}
          </>
        )}

        {/* === СТРАНИЦА ВАКАНСИЙ === */}
        {activeTab === 'jobs' && (
          <>
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder={t.jobs}
                className="w-full bg-white text-gray-800 py-3 pl-12 pr-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filters */}
            <div className="mb-4 space-y-2">
              <div className="flex gap-2 overflow-x-auto pb-2">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">{t.allCities}</button>
                <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">Актау</button>
                <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">Жанаозен</button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">{t.allTypes}</button>
                <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">Полная занятость</button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">{t.all}</button>
                <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">Продажи</button>
                <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap">IT</button>
              </div>
            </div>

            <p className="text-gray-500 text-sm mb-4">{jobsData.length} {t.found}</p>

            {/* Job Cards */}
            {jobsData.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900">{job.title[lang]}</h3>
                  <Star className="text-gray-300" size={20} />
                </div>
                <p className="text-gray-500 mb-3">{job.company}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {job.experience[lang]}</span>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-lg">{job.salary}</span>
                  <span className="bg-blue-100 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">AI: {job.aiMatch}</span>
                </div>
                <div className="flex gap-2 mb-4">
                  {job.tags.map((tag, i) => (
                    <span key={i} className={`text-xs px-3 py-1 rounded-full ${
                      tag === 'Grant' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                    }`}>{tag}</span>
                  ))}
                </div>
                <button className="w-full bg-blue-600 text-white font-medium py-3 rounded-xl hover:bg-blue-700">
                  {t.apply}
                </button>
              </div>
            ))}
          </>
        )}

        {/* === СТРАНИЦА ГРАНТ === */}
        {activeTab === 'grant' && (
          <div className="space-y-6">
            {/* Orange Grant Card */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-6 text-white shadow-lg">
              <h2 className="text-xl font-bold mb-4">{t.grantTitle}</h2>
              <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm mb-4">
                <div className="flex justify-between mb-2 text-sm opacity-90">
                  <span>{t.totalGrant}</span>
                  <span className="font-bold">500 000 ₸</span>
                </div>
                <div className="flex justify-between mb-2 text-sm opacity-90">
                  <span>{t.paid}</span>
                  <span className="font-bold">250 002 ₸</span>
                </div>
                <div className="flex justify-between mb-4 text-sm opacity-90">
                  <span>{t.remaining}</span>
                  <span className="font-bold">249 998 ₸</span>
                </div>
                <div className="w-full bg-black/20 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full w-1/2"></div>
                </div>
                <p className="text-xs font-medium">50% repaid • 18 {t.monthsLeft}</p>
              </div>
            </div>

            {/* How It Works */}
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="bg-white p-2 rounded-xl text-orange-500 shadow-sm">!</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{t.howItWorks}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Work in grant-eligible jobs to automatically deduct monthly repayments from your salary.
                  </p>
                </div>
              </div>
            </div>

            {/* Monthly Target */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-green-100 p-2 rounded-xl text-green-600">
                  <TrendingUp size={20} />
                </div>
                <h3 className="font-bold text-gray-900">{t.monthlyTarget}</h3>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">13 889 ₸</p>
              <p className="text-sm text-gray-500">Current salary coverage: Approximately 1296% of target</p>
            </div>
          </div>
        )}

        {/* === СТРАНИЦА ПРОФИЛЬ === */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* Profile Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-blue-200 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <User size={40} className="text-blue-600" />
                </div>
                <h2 className="font-bold text-xl">{userName || 'User'}</h2>
                <p className="text-gray-500 text-sm">Актау · {userRole === 'seeker' ? 'Соискатель' : userRole === 'graduate' ? 'Выпускник' : 'Работодатель'}</p>
              </div>
              <button className="w-full bg-blue-600 text-white font-medium py-3 rounded-xl">{t.editProfile}</button>
            </div>

            {/* Profile Info */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">{t.profile}</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500">{t.city}</span>
                  <span className="font-medium">Актау</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500">{t.experience}</span>
                  <span className="font-medium">Без опыта</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500">{t.desiredJob}</span>
                  <span className="font-medium">Sales / Service</span>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">{t.skills}</h3>
              <div className="flex flex-wrap gap-2">
                {['Продажи', 'Английский', 'Касса', 'Бухгалтерия', 'IT', 'Excel'].map((skill, i) => (
                  <span key={i} className={`px-4 py-2 rounded-full text-sm font-medium ${
                    i < 3 ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600'
                  }`}>{skill}</span>
                ))}
              </div>
            </div>

            {/* Telegram Connected */}
            <div className="bg-blue-50 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">✈️</span>
                <div>
                  <h3 className="font-bold text-blue-600">{t.telegramConnected}</h3>
                  <p className="text-blue-400 text-sm">@{userEmail.split('@')[1] || 'username'}</p>
                </div>
              </div>
            </div>

            {/* Logout */}
            <button 
              onClick={() => { setStep('role'); setUserRole(null); setUserName(''); setActiveTab('home'); }}
              className="w-full bg-gray-100 text-gray-600 font-medium py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <LogOut size={20} />
              {t.logout}
            </button>
          </div>
        )}
      </div>

      {/* BOTTOM NAV */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2">
        <div className="flex justify-around">
          {[
            { id: 'home', icon: Home, label: t.home },
            { id: 'jobs', icon: Briefcase, label: t.jobs },
            { id: 'grant', icon: GraduationCap, label: t.grant },
            { id: 'profile', icon: User, label: t.profile }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center py-2 px-4 ${
                activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'
              }`}
            >
              <tab.icon size={24} className={activeTab === tab.id ? 'fill-blue-600' : ''} />
              <span className="text-xs mt-1 font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
