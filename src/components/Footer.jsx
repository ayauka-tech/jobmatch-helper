import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">© 2024 JobMatch Helper. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" className="text-gray-400 hover:text-primary text-sm">Privacy</a>
          <a href="#" className="text-gray-400 hover:text-primary text-sm">Terms</a>
        </div>
      </div>
    </footer>
  );
}
