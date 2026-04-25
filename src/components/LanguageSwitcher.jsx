import React from 'react';

const translations = {
  en: { label: 'English', nav: { home: 'Home', jobs: 'Jobs', ai: 'AI Recs', about: 'About' }, hero: { title: 'Find Your Dream Job', subtitle: 'Connect with top employers in Kazakhstan instantly.' }, btn: 'Open Telegram Bot' },
  ru: { label: 'Русский', nav: { home: 'Главная', jobs: 'Вакансии', ai: 'AI Рекомендации', about: 'О нас' }, hero: { title: 'Найти работу мечты', subtitle: 'Мгновенно свяжитесь с лучшими работодателями.' }, btn: 'Открыть Telegram Бот' },
  kz: { label: 'Қазақша', nav: { home: 'Басты', jobs: 'Жұмыстар', ai: 'AI Ұсыныстар', about: 'Біз туралы' }, hero: { title: 'Армандағы жұмысты тап', subtitle: 'Қазақстанның үздік жұмыс берушілерімен байланысыңыз.' }, btn: 'Telegram Ботты ашу' },
};

export const useTranslation = (lang) => {
  return translations[lang] || translations.ru;
};

export default function LanguageSwitcher({ lang, setLang }) {
  const langs = ['kz', 'ru', 'en'];
  return (
    <div className="flex bg-gray-200 p-1 rounded-lg">
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1 text-xs font-bold rounded-md uppercase transition-all ${
            lang === l ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
