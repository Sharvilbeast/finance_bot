import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ChatHeader from './ChatHeader';
import BottomTabNavigation from './BottomTabNavigation';
import AuthenticationWrapper from './AuthenticationWrapper';

const NavigationShell = ({ children, user = null }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Authentication pages that should use the AuthenticationWrapper
  const authPages = ['/user-login', '/user-registration'];
  const isAuthPage = authPages?.includes(location?.pathname);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location?.pathname]);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // For authentication pages, use the AuthenticationWrapper
  if (isAuthPage) {
    return (
      <AuthenticationWrapper>
        {children}
      </AuthenticationWrapper>
    );
  }

  // For main application pages, use the full navigation shell
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <ChatHeader 
        user={user}
        onMenuToggle={handleMobileMenuToggle}
      />

      {/* Navigation */}
      <BottomTabNavigation />

      {/* Main Content */}
      <main className="pt-16 pb-16 lg:pb-0 lg:pl-64">
        <div className="min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-4rem)]">
          {children}
        </div>
      </main>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default NavigationShell;