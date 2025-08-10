import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const ChatHeader = ({ user = null, onMenuToggle = () => {} }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const getPageTitle = () => {
    switch (location?.pathname) {
      case '/main-chat-interface':
        return 'FinanceBot';
      case '/conversation-history':
        return 'Conversation History';
      case '/financial-calculators-hub':
        return 'Financial Tools';
      case '/user-profile-settings':
        return 'Profile Settings';
      default:
        return 'FinanceBot';
    }
  };

  const handleUserMenuToggle = () => {
    setShowUserMenu(!showUserMenu);
  };

  const handleProfileClick = () => {
    navigate('/user-profile-settings');
    setShowUserMenu(false);
  };

  const handleLogout = () => {
    // Handle logout logic here
    navigate('/user-login');
    setShowUserMenu(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left Section - Logo and Title */}
        <div className="flex items-center space-x-3">
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuToggle}
              className="text-foreground"
            >
              <Icon name="Menu" size={20} />
            </Button>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-primary-foreground"
                fill="currentColor"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-foreground">
                {getPageTitle()}
              </h1>
            </div>
          </div>
        </div>

        {/* Right Section - User Menu */}
        <div className="flex items-center space-x-2">
          {user ? (
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleUserMenuToggle}
                className="flex items-center space-x-2 text-foreground"
              >
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} />
                </div>
                <span className="hidden md:inline text-sm font-medium">
                  {user?.name || 'User'}
                </span>
                <Icon name="ChevronDown" size={16} />
              </Button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-soft-lg z-50">
                  <div className="py-2">
                    <button
                      onClick={handleProfileClick}
                      className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="Settings" size={16} className="mr-3" />
                      Profile Settings
                    </button>
                    <hr className="my-1 border-border" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-destructive hover:bg-muted transition-smooth"
                    >
                      <Icon name="LogOut" size={16} className="mr-3" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/user-login')}
            >
              Sign In
            </Button>
          )}
        </div>
      </div>
      {/* Mobile Title */}
      <div className="sm:hidden px-4 pb-3">
        <h1 className="text-lg font-semibold text-foreground">
          {getPageTitle()}
        </h1>
      </div>
      {/* Click outside to close menu */}
      {showUserMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </header>
  );
};

export default ChatHeader;