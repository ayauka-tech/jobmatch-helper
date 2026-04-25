import React from 'react';

export default function About({ lang }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">About JobMatch Helper</h1>
      <div className="prose text-gray-600">
        <p className="mb-4">
          JobMatch Helper is a hackathon project designed to bridge the gap between youth and employment opportunities in Kazakhstan.
        </p>
        <p>
          We leverage AI to match candidates with suitable positions and streamline the application process through Telegram.
        </p>
      </div>
    </div>
  );
}
