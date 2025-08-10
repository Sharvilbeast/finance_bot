import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Bank-Level Security',
      description: 'Your data is protected with enterprise-grade encryption'
    },
    {
      icon: 'Lock',
      title: '256-bit SSL Encryption',
      description: 'All communications are secured end-to-end'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'We never share your personal financial information'
    },
    {
      icon: 'CheckCircle',
      title: 'SOC 2 Compliant',
      description: 'Audited security controls and data protection'
    }
  ];

  const certifications = [
    {
      name: 'PCI DSS',
      description: 'Payment Card Industry Data Security Standard',
      badge: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=60&h=40&fit=crop&crop=center'
    },
    {
      name: 'ISO 27001',
      description: 'Information Security Management',
      badge: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=60&h=40&fit=crop&crop=center'
    },
    {
      name: 'GDPR',
      description: 'General Data Protection Regulation',
      badge: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=60&h=40&fit=crop&crop=center'
    }
  ];

  return (
    <div className="mt-8 space-y-6">
      {/* Security Features */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-4 text-center">
          Your Security is Our Priority
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={feature?.icon} size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground">{feature?.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Compliance Badges */}
      <div>
        <h4 className="text-xs font-medium text-muted-foreground text-center mb-3 uppercase tracking-wider">
          Trusted & Compliant
        </h4>
        <div className="flex items-center justify-center space-x-6">
          {certifications?.map((cert, index) => (
            <div key={index} className="flex flex-col items-center space-y-1">
              <div className="w-12 h-8 bg-muted rounded border border-border flex items-center justify-center">
                <span className="text-xs font-bold text-muted-foreground">{cert?.name}</span>
              </div>
              <span className="text-xs text-muted-foreground text-center max-w-16">
                {cert?.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Trust Indicators */}
      <div className="flex items-center justify-center space-x-6 text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Icon name="Users" size={12} />
          <span>50,000+ Users</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Star" size={12} />
          <span>4.9/5 Rating</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Award" size={12} />
          <span>Industry Certified</span>
        </div>
      </div>
    </div>
  );
};

export default SecurityBadges;