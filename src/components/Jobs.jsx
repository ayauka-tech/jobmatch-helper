import React from 'react';
import { MapPin, Clock, Star } from 'lucide-react';
import { jobsData } from '../data/jobs';

export default function Jobs({ lang }) {
  return (
    <div className="max-w-4xl mx-auto px-4 -mt-10 pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {lang === 'kz' ? 'Соңғы вакансиялар' : lang === 'ru' ? 'Свежие вакансии' : 'Latest Jobs'}
        </h2>
        <span className="text-sm text-gray-500">{jobsData.length} found</span>
      </div>

      <div className="space-y-4">
        {jobsData.map((job) => (
          <div key={job.id} className="card relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{job.title[lang]}</h3>
                <p className="text-gray-500 font-medium">{job.company}</p>
              </div>
              <button className="text-gray-300 hover:text-yellow-400"><Star size={20} /></button>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1"><MapPin size={14} /> {job.location[lang]}</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {job.type[lang]}</span>
            </div>

            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-bold text-gray-900">{job.salary}</span>
              <span className="bg-blue-100 text-primary text-xs font-bold px-2 py-1 rounded-md">
                AI: {job.aiMatch} Match
              </span>
            </div>

            <div className="flex gap-2 mb-4">
              {job.tags.map(tag => (
                <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-md">{tag}</span>
              ))}
            </div>

            <button className="w-full bg-primary hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">
              {lang === 'kz' ? 'Өтініш беру' : lang === 'ru' ? 'Откликнуться' : 'Apply Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
