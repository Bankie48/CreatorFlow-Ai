
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { icon: 'home', label: t('nav.home'), path: '/dashboard' },
    { icon: 'description', label: t('nav.scripts'), path: '/vault' },
    { icon: 'add_circle', label: t('nav.create'), path: '/script-engine', highlight: true },
    { icon: 'insights', label: t('nav.analytics'), path: '/analytics' },
    { icon: 'person', label: t('nav.profile'), path: '/settings' },
  ];

  // Hide nav on these routes
  if ([
    '/login', 
    '/forgot-password', 
    '/reset-password', 
    '/onboarding', 
    '/teleprompter', 
    '/payment-success', 
    '/admin'
  ].includes(location.pathname)) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-xl border-t border-border px-6 py-2 z-50">
      <div className="flex justify-between items-end max-w-md mx-auto h-16 pb-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              item.highlight ? 'relative -top-5' : ''
            } ${location.pathname === item.path ? 'text-primary' : 'text-gray-400 hover:text-gray-200'}`}
          >
            {item.highlight ? (
              <div className="size-14 rounded-full bg-primary shadow-lg shadow-primary/30 flex items-center justify-center text-background border-4 border-background">
                <span className="material-symbols-outlined text-3xl font-bold">add</span>
              </div>
            ) : (
              <>
                <span className={`material-symbols-outlined ${location.pathname === item.path ? 'material-symbols-filled' : ''}`}>
                  {item.icon}
                </span>
                <span className="text-[10px] font-medium">{item.label}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
