import React, { useState } from 'react';
import NavigationShell from '../../components/ui/NavigationShell';
import ProfileHeader from './components/ProfileHeader';
import FinancialPreferences from './components/FinancialPreferences';
import ChatPreferences from './components/ChatPreferences';
import PrivacySecurity from './components/PrivacySecurity';
import AccountStatistics from './components/AccountStatistics';
import DataManagement from './components/DataManagement';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UserProfileSettings = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [user, setUser] = useState({
    name: 'Sharvil Patil',
    email: 'sharvil.patil@email.com',
    avatar: '/assets/images/no_image.png'
  });

  const [preferences, setPreferences] = useState({
    financial: {
      goals: ['budgeting', 'investing'],
      riskTolerance: 3,
      currency: 'USD',
      experienceLevel: 'intermediate'
    },
    chat: {
      notifications: {
        email: true,
        push: false,
        weekly_summary: true,
        market_alerts: false
      },
      responseDetail: 'intermediate',
      exportFormat: 'pdf',
      autoSave: true,
      typingIndicators: true
    },
    privacy: {
      dataSharing: {
        analytics: false,
        marketing: false,
        research: true
      },
      conversationRetention: '1year',
      twoFactorEnabled: false,
      activeSessions: 3
    }
  });

  const [statistics] = useState({
    totalConversations: 127,
    averageSessionTime: '8m 32s',
    mostActiveDay: 'Tuesday',
    totalQuestions: 543,
    goalProgress: 68,
    dataUsage: '2.3 MB',
    joinDate: '2024-01-15',
    lastActive: '2024-03-15'
  });

  const sections = [
    { id: 'profile', label: 'Profile', icon: 'User', description: 'Personal information and avatar' },
    { id: 'financial', label: 'Financial', icon: 'Target', description: 'Goals and preferences' },
    { id: 'chat', label: 'Chat', icon: 'MessageSquare', description: 'Chat experience settings' },
    { id: 'privacy', label: 'Privacy & Security', icon: 'Shield', description: 'Privacy and security settings' },
    { id: 'statistics', label: 'Statistics', icon: 'BarChart3', description: 'Usage insights and activity' },
    { id: 'data', label: 'Data Management', icon: 'Database', description: 'Export and manage your data' }
  ];

  const handleProfileUpdate = (updatedProfile) => {
    setUser(prev => ({ ...prev, ...updatedProfile }));
  };

  const handleFinancialPreferencesUpdate = (updatedPreferences) => {
    setPreferences(prev => ({
      ...prev,
      financial: updatedPreferences
    }));
  };

  const handleChatPreferencesUpdate = (updatedPreferences) => {
    setPreferences(prev => ({
      ...prev,
      chat: updatedPreferences
    }));
  };

  const handlePrivacySettingsUpdate = (updatedSettings) => {
    setPreferences(prev => ({
      ...prev,
      privacy: updatedSettings
    }));
  };

  const handleExportData = (exportData) => {
    console.log('Exporting data:', exportData);
    // Handle data export logic here
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <ProfileHeader
            user={user}
            onProfileUpdate={handleProfileUpdate}
          />
        );
      case 'financial':
        return (
          <FinancialPreferences
            preferences={preferences?.financial}
            onPreferencesUpdate={handleFinancialPreferencesUpdate}
          />
        );
      case 'chat':
        return (
          <ChatPreferences
            preferences={preferences?.chat}
            onPreferencesUpdate={handleChatPreferencesUpdate}
          />
        );
      case 'privacy':
        return (
          <PrivacySecurity
            settings={preferences?.privacy}
            onSettingsUpdate={handlePrivacySettingsUpdate}
          />
        );
      case 'statistics':
        return <AccountStatistics statistics={statistics} />;
      case 'data':
        return <DataManagement onExportData={handleExportData} />;
      default:
        return null;
    }
  };

  return (
    <NavigationShell user={user}>
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon name="Settings" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Profile & Settings</h1>
                <p className="text-muted-foreground">Manage your account and customize your FinanceBot experience</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Sidebar Navigation */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-foreground mb-4">Settings</h2>
                <nav className="space-y-2">
                  {sections?.map((section) => (
                    <button
                      key={section?.id}
                      onClick={() => setActiveSection(section?.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-smooth ${
                        activeSection === section?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon name={section?.icon} size={18} />
                      <div>
                        <div className="text-sm font-medium">{section?.label}</div>
                        <div className={`text-xs ${
                          activeSection === section?.id
                            ? 'text-primary-foreground/80'
                            : 'text-muted-foreground'
                        }`}>
                          {section?.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Mobile Section Selector */}
            <div className="lg:hidden mb-6">
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold text-foreground">Settings</h2>
                  <Icon name="ChevronDown" size={20} className="text-muted-foreground" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {sections?.map((section) => (
                    <Button
                      key={section?.id}
                      variant={activeSection === section?.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setActiveSection(section?.id)}
                      iconName={section?.icon}
                      iconPosition="left"
                      className="justify-start"
                    >
                      {section?.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {renderActiveSection()}
            </div>
          </div>
        </div>

        {/* Copyright Footer */}
        <footer className="bg-card border-t border-border mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-sm text-muted-foreground">
              © 2025 Sharvil Patil. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};

export default UserProfileSettings;