import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Home, Bot, Info, Menu, X } from 'lucide-react';

export default function Navbar({ lang, setLang }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  
  // Import translations locally to avoid circular dependency in this snippet
  const t = {
    en: { home: 'Home', jobs: 'Jobs', ai: 'AI', about: 'About' },
    ru: { home: 'Главная', jobs: 'Вакансии', ai: 'AI', about: 'О нас' },
    kz: { home: 'Басты', jobs: 'Жұмыс', ai: 'AI', about: 'Біз' },
  }[lang];

  const links = [
    { path: '/', label: t.home, icon: <Home size={20} /> },
    { path: '/jobs', label: t.jobs, icon: <Briefcase size={20} /> },
    { path: '/ai', label: t.ai, icon: <Bot size={20} /> },
    { path: '/about', label: t.about, icon: <Info size={20} /> },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold text-primary">JobMatch Helper</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path ? 'text-primary' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button onClick={() => setLang(lang === 'en' ? 'ru' : lang === 'ru' ? 'kz' : 'en')} className="text-xs font-bold bg-gray-100 px-2 py-1 rounded">
              {lang.toUpperCase()}
            </button>
          </div>

          {/* Mobile Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="px-3 py-2">
               <button onClick={() => setLang(lang === 'en' ? 'ru' : lang === 'ru' ? 'kz' : 'en')} className="text-xs font-bold bg-gray-100 px-2 py-1 rounded w-full text-left">
                Change Language ({lang.toUpperCase()})
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
