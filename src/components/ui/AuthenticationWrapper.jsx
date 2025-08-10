import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';

const AuthenticationWrapper = ({ children, showAlternativeAuth = true }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isLoginPage = location?.pathname === '/user-login';
  const isRegistrationPage = location?.pathname === '/user-registration';

  const handleAlternativeAuth = () => {
    if (isLoginPage) {
      navigate('/user-registration');
    } else if (isRegistrationPage) {
      navigate('/user-login');
    }
  };

  const getAlternativeAuthText = () => {
    if (isLoginPage) {
      return {
        question: "Don't have an account?",
        action: "Sign up"
      };
    } else if (isRegistrationPage) {
      return {
        question: "Already have an account?",
        action: "Sign in"
      };
    }
    return { question: '', action: '' };
  };

  const alternativeAuth = getAlternativeAuthText();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6 lg:p-8">
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-xl">
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 text-primary-foreground"
              fill="currentColor"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">FinanceBot</h1>
            <p className="text-sm text-muted-foreground">Your AI Financial Assistant</p>
          </div>
        </div>

        {showAlternativeAuth && alternativeAuth?.action && (
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-muted-foreground">{alternativeAuth?.question}</span>
            <Button
              variant="link"
              size="sm"
              onClick={handleAlternativeAuth}
              className="p-0 h-auto font-medium"
            >
              {alternativeAuth?.action}
            </Button>
          </div>
        )}
      </header>
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>
      {/* Footer */}
      <footer className="p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 12l2 2 4-4" />
                <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" />
                <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" />
              </svg>
              <span>Bank-level Security</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <circle cx="12" cy="16" r="1" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>256-bit Encryption</span>
            </div>
          </div>
          
          <div className="text-xs text-muted-foreground">
            © 2025 FinanceBot. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AuthenticationWrapper;