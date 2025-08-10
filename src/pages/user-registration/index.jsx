import React from 'react';
import NavigationShell from '../../components/ui/NavigationShell';
import SocialRegistration from './components/SocialRegistration';
import RegistrationForm from './components/RegistrationForm';
import SecurityBadges from './components/SecurityBadges';

const UserRegistration = () => {
  return (
    <NavigationShell>
      <div className="min-h-screen bg-background">
        <div className="max-w-md mx-auto px-6 py-8">
          {/* Social Registration Options */}
          <SocialRegistration />
          
          {/* Main Registration Form */}
          <RegistrationForm />
          
          {/* Security Trust Indicators */}
          <SecurityBadges />
        </div>
      </div>
    </NavigationShell>
  );
};

export default UserRegistration;