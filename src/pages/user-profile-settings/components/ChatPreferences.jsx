import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ChatPreferences = ({ preferences, onPreferencesUpdate }) => {
  const [localPreferences, setLocalPreferences] = useState({
    notifications: preferences?.notifications || {
      email: true,
      push: false,
      weekly_summary: true,
      market_alerts: false
    },
    responseDetail: preferences?.responseDetail || 'intermediate',
    exportFormat: preferences?.exportFormat || 'pdf',
    autoSave: preferences?.autoSave || true,
    typingIndicators: preferences?.typingIndicators || true
  });

  const [hasChanges, setHasChanges] = useState(false);

  const responseDetailLevels = [
    {
      value: 'beginner',
      label: 'Beginner Friendly',
      description: 'Detailed explanations with financial terms defined',
      icon: 'BookOpen'
    },
    {
      value: 'intermediate',
      label: 'Balanced',
      description: 'Clear explanations with moderate detail',
      icon: 'Target'
    },
    {
      value: 'advanced',
      label: 'Expert Level',
      description: 'Concise responses assuming financial knowledge',
      icon: 'Zap'
    }
  ];

  const exportFormats = [
    { value: 'pdf', label: 'PDF Document', icon: 'FileText' },
    { value: 'txt', label: 'Text File', icon: 'File' },
    { value: 'json', label: 'JSON Data', icon: 'Code' }
  ];

  const notificationOptions = [
    {
      key: 'email',
      label: 'Email Notifications',
      description: 'Receive conversation summaries and updates via email',
      icon: 'Mail'
    },
    {
      key: 'push',
      label: 'Push Notifications',
      description: 'Browser notifications for important financial alerts',
      icon: 'Bell'
    },
    {
      key: 'weekly_summary',
      label: 'Weekly Summary',
      description: 'Weekly digest of your financial conversations and insights',
      icon: 'Calendar'
    },
    {
      key: 'market_alerts',
      label: 'Market Alerts',
      description: 'Notifications about significant market changes',
      icon: 'TrendingUp'
    }
  ];

  const handleNotificationToggle = (key) => {
    setLocalPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev?.notifications,
        [key]: !prev?.notifications?.[key]
      }
    }));
    setHasChanges(true);
  };

  const handleResponseDetailChange = (value) => {
    setLocalPreferences(prev => ({ ...prev, responseDetail: value }));
    setHasChanges(true);
  };

  const handleExportFormatChange = (value) => {
    setLocalPreferences(prev => ({ ...prev, exportFormat: value }));
    setHasChanges(true);
  };

  const handleToggle = (key) => {
    setLocalPreferences(prev => ({ ...prev, [key]: !prev?.[key] }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onPreferencesUpdate(localPreferences);
    setHasChanges(false);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="MessageSquare" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Chat Preferences</h3>
            <p className="text-sm text-muted-foreground">Customize your chat experience and notifications</p>
          </div>
        </div>
        {hasChanges && (
          <Button variant="default" size="sm" onClick={handleSave}>
            Save Changes
          </Button>
        )}
      </div>
      <div className="space-y-8">
        {/* Notification Settings */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Notification Settings</h4>
          <div className="space-y-4">
            {notificationOptions?.map((option) => (
              <div
                key={option?.key}
                className="flex items-start space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth"
              >
                <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
                  <Icon name={option?.icon} size={18} className="text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="text-sm font-medium text-foreground">{option?.label}</h5>
                      <p className="text-xs text-muted-foreground mt-1">{option?.description}</p>
                    </div>
                    <Checkbox
                      checked={localPreferences?.notifications?.[option?.key]}
                      onChange={() => handleNotificationToggle(option?.key)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Response Detail Level */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Response Detail Level</h4>
          <div className="space-y-3">
            {responseDetailLevels?.map((level) => (
              <div
                key={level?.value}
                onClick={() => handleResponseDetailChange(level?.value)}
                className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  localPreferences?.responseDetail === level?.value
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
                    <Icon name={level?.icon} size={18} className="text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        localPreferences?.responseDetail === level?.value
                          ? 'border-primary bg-primary' :'border-border'
                      }`}>
                        {localPreferences?.responseDetail === level?.value && (
                          <div className="w-2 h-2 bg-primary-foreground rounded-full m-0.5"></div>
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">{level?.label}</div>
                        <div className="text-xs text-muted-foreground">{level?.description}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Format */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Conversation Export Format</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {exportFormats?.map((format) => (
              <div
                key={format?.value}
                onClick={() => handleExportFormatChange(format?.value)}
                className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  localPreferences?.exportFormat === format?.value
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex flex-col items-center text-center space-y-2">
                  <Icon name={format?.icon} size={24} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{format?.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Settings */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Additional Settings</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Save" size={18} className="text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium text-foreground">Auto-save Conversations</div>
                  <div className="text-xs text-muted-foreground">Automatically save chat history</div>
                </div>
              </div>
              <Checkbox
                checked={localPreferences?.autoSave}
                onChange={() => handleToggle('autoSave')}
              />
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="MoreHorizontal" size={18} className="text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium text-foreground">Typing Indicators</div>
                  <div className="text-xs text-muted-foreground">Show when FinanceBot is typing</div>
                </div>
              </div>
              <Checkbox
                checked={localPreferences?.typingIndicators}
                onChange={() => handleToggle('typingIndicators')}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPreferences;