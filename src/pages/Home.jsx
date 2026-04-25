import React from 'react';
import Hero from '../components/Hero';
import Jobs from '../components/Jobs';

export default function Home({ lang }) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Hero lang={lang} />
      <Jobs lang={lang} />
    </div>
  );
}
