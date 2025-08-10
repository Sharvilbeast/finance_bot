import React from 'react';
import NavigationShell from '../../components/ui/NavigationShell';
import LoginForm from './components/LoginForm';
import SocialLoginOptions from './components/SocialLoginOptions';
import SecurityIndicators from './components/SecurityIndicators';

const UserLogin = () => {
  return (
    <NavigationShell>
      <div className="min-h-screen bg-background">
        {/* Main Content */}
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="w-full max-w-md space-y-8">
            {/* Social Login Options */}
            <SocialLoginOptions />
            
            {/* Login Form */}
            <LoginForm />
            
            {/* Security Indicators */}
            <div className="mt-12">
              <SecurityIndicators />
            </div>
          </div>
        </div>

        {/* Additional Trust Elements */}
        <div className="bg-muted/30 py-12">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Trusted by Financial Professionals
              </h3>
              <p className="text-muted-foreground">
                Join thousands of users who trust FinanceBot for their financial guidance
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">50K+</div>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">1M+</div>
                <p className="text-sm text-muted-foreground">Questions Answered</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">99.9%</div>
                <p className="text-sm text-muted-foreground">Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NavigationShell>
  );
};

export default UserLogin;