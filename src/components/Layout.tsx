import React from 'react';
import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import { useLanguage } from '../context/LanguageContext';

const Layout: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div 
      className="min-h-screen bg-gray-50 relative" 
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `radial-gradient(circle at 25% 25%, #3b82f610 0%, transparent 50%), 
                                radial-gradient(circle at 75% 75%, #8b5cf610 0%, transparent 50%)`
             }}>
        </div>
      </div>
      
      <main className="relative z-10 pb-24 min-h-screen">
        <Outlet />
      </main>
      <Navigation />
    </div>
  );
};

export default Layout;