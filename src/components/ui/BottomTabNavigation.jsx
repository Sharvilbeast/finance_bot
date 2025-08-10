import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = ({ className = '' }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    {
      id: 'chat',
      label: 'Chat',
      icon: 'MessageCircle',
      path: '/main-chat-interface',
      description: 'AI Financial Assistant'
    },
    {
      id: 'history',
      label: 'History',
      icon: 'Clock',
      path: '/conversation-history',
      description: 'Past Conversations'
    },
    {
      id: 'tools',
      label: 'Tools',
      icon: 'Calculator',
      path: '/financial-calculators-hub',
      description: 'Financial Calculators'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: 'User',
      path: '/user-profile-settings',
      description: 'Settings & Account'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className={`lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border ${className}`}>
        <div className="flex items-center justify-around h-16 px-2">
          {navigationItems?.map((item) => {
            const active = isActive(item?.path);
            return (
              <button
                key={item?.id}
                onClick={() => handleNavigation(item?.path)}
                className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-smooth ${
                  active
                    ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
                aria-label={item?.description}
              >
                <div className={`p-1 rounded-lg transition-smooth ${
                  active ? 'bg-primary/10' : ''
                }`}>
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    strokeWidth={active ? 2.5 : 2}
                  />
                </div>
                <span className={`text-xs mt-1 font-medium transition-smooth ${
                  active ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {item?.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
      {/* Desktop Sidebar Navigation */}
      <nav className={`hidden lg:flex fixed left-0 top-16 bottom-0 w-64 bg-card border-r border-border z-40 ${className}`}>
        <div className="flex flex-col w-full py-6">
          <div className="px-6 mb-6">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Navigation
            </h2>
          </div>
          
          <div className="flex-1 px-3">
            {navigationItems?.map((item) => {
              const active = isActive(item?.path);
              return (
                <button
                  key={item?.id}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center w-full px-3 py-3 mb-1 rounded-lg transition-smooth ${
                    active
                      ? 'bg-primary text-primary-foreground shadow-soft'
                      : 'text-foreground hover:bg-muted hover:text-foreground'
                  }`}
                  aria-label={item?.description}
                >
                  <div className="flex items-center justify-center w-5 h-5 mr-3">
                    <Icon 
                      name={item?.icon} 
                      size={20} 
                      strokeWidth={active ? 2.5 : 2}
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium">
                      {item?.label}
                    </span>
                    <span className={`text-xs ${
                      active 
                        ? 'text-primary-foreground/80' 
                        : 'text-muted-foreground'
                    }`}>
                      {item?.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="px-6 pt-6 border-t border-border">
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Shield" size={14} />
              <span>Secure & Encrypted</span>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default BottomTabNavigation;