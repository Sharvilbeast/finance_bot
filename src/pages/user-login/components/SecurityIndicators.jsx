import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityIndicators = () => {
  const securityFeatures = [
    {
      id: 'encryption',
      icon: 'Shield',
      title: 'Bank-level Security',
      description: '256-bit SSL encryption protects your data'
    },
    {
      id: 'privacy',
      icon: 'Lock',
      title: 'Privacy Protected',
      description: 'Your financial data stays confidential'
    },
    {
      id: 'compliance',
      icon: 'CheckCircle',
      title: 'Compliance Ready',
      description: 'SOC 2 Type II certified platform'
    }
  ];

  const trustBadges = [
    {
      id: 'norton',
      name: 'Norton Secured',
      icon: 'Shield'
    },
    {
      id: 'ssl',
      name: 'SSL Secured',
      icon: 'Lock'
    },
    {
      id: 'gdpr',
      name: 'GDPR Compliant',
      icon: 'CheckCircle'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Security Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {securityFeatures?.map((feature) => (
          <div
            key={feature?.id}
            className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full mb-3">
              <Icon 
                name={feature?.icon} 
                size={20} 
                className="text-primary" 
              />
            </div>
            <h3 className="text-sm font-medium text-foreground mb-1">
              {feature?.title}
            </h3>
            <p className="text-xs text-muted-foreground">
              {feature?.description}
            </p>
          </div>
        ))}
      </div>
      {/* Trust Badges */}
      <div className="flex items-center justify-center space-x-6">
        {trustBadges?.map((badge) => (
          <div
            key={badge?.id}
            className="flex items-center space-x-2 text-xs text-muted-foreground"
          >
            <Icon name={badge?.icon} size={14} />
            <span>{badge?.name}</span>
          </div>
        ))}
      </div>
      {/* Additional Security Info */}
      <div className="bg-success/10 border border-success/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-success mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-success mb-1">
              Secure Login Process
            </h4>
            <p className="text-xs text-success/80">
              Your login credentials are encrypted and never stored in plain text. 
              We use industry-standard security measures to protect your account.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityIndicators;