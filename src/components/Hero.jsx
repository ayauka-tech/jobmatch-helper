import React from 'react';
import { Search, Send } from 'lucide-react';

export default function Hero({ lang }) {
  const content = {
    en: { title: "Find Your Dream Job", sub: "AI-powered matching for youth in Kazakhstan", search: "Search jobs...", cta: "Open Telegram Bot" },
    ru: { title: "Найти работу мечты", sub: "AI-подбор работы для молодежи в Казахстане", search: "Поиск вакансий...", cta: "Открыть Telegram Бот" },
    kz: { title: "Армандағы жұмысты тап", sub: "Қазақстан жастарына арналған AI жұмыс іздеу", search: "Жұмыс іздеу...", cta: "Telegram Ботты ашу" },
  }[lang];

  return (
    <div className="bg-gradient-to-br from-primary to-blue-600 text-white rounded-b-3xl pb-20 pt-16 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">{content.title}</h1>
      <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">{content.sub}</p>
      
      <div className="max-w-md mx-auto relative mb-8">
        <input 
          type="text" 
          placeholder={content.search} 
          className="w-full py-4 pl-12 pr-4 rounded-full text-gray-800 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <Search className="absolute left-4 top-4 text-gray-400" size={24} />
      </div>

      <a 
        href="https://t.me/jobmatch_helper_bot" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-50 transition-transform hover:scale-105"
      >
        <Send size={20} />
        {content.cta}
      </a>
    </div>
  );
}
