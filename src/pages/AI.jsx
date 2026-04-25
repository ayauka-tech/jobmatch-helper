import React from 'react';
import { Bot, ArrowRight } from 'lucide-react';

export default function AI({ lang }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-100 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
          <Bot size={32} />
        </div>
        <h2 className="text-2xl font-bold mb-2">AI Career Assistant</h2>
        <p className="text-gray-500 mb-8">
          {lang === 'ru' ? 'Наш бот проанализирует ваши навыки и подберет идеальную работу.' : 
           lang === 'kz' ? 'Біздің бот дағдыларыңызды талдап, идеалды жұмысты табады.' : 
           'Our bot analyzes your skills to find the perfect job match.'}
        </p>
        <a 
          href="https://t.me/jobmatch_helper_bot"
          className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
        >
          Start AI Analysis <ArrowRight size={18} />
        </a>
      </div>
    </div>
  );
}
