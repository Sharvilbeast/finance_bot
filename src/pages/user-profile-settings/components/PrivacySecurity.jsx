import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PrivacySecurity = ({ settings, onSettingsUpdate }) => {
  const [localSettings, setLocalSettings] = useState({
    dataSharing: settings?.dataSharing || {
      analytics: false,
      marketing: false,
      research: true
    },
    conversationRetention: settings?.conversationRetention || '1year',
    twoFactorEnabled: settings?.twoFactorEnabled || false,
    activeSessions: settings?.activeSessions || 3
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const retentionOptions = [
    { value: '3months', label: '3 Months', description: 'Conversations deleted after 3 months' },
    { value: '6months', label: '6 Months', description: 'Conversations deleted after 6 months' },
    { value: '1year', label: '1 Year', description: 'Conversations deleted after 1 year' },
    { value: 'never', label: 'Never', description: 'Keep conversations indefinitely' }
  ];

  const dataSharingOptions = [
    {
      key: 'analytics',
      label: 'Usage Analytics',
      description: 'Help improve FinanceBot by sharing anonymous usage data',
      icon: 'BarChart3'
    },
    {
      key: 'marketing',
      label: 'Marketing Communications',
      description: 'Receive updates about new features and financial insights',
      icon: 'Mail'
    },
    {
      key: 'research',
      label: 'Financial Research',
      description: 'Contribute to financial research studies (anonymized)',
      icon: 'Search'
    }
  ];

  const handleDataSharingToggle = (key) => {
    setLocalSettings(prev => ({
      ...prev,
      dataSharing: {
        ...prev?.dataSharing,
        [key]: !prev?.dataSharing?.[key]
      }
    }));
    setHasChanges(true);
  };

  const handleRetentionChange = (value) => {
    setLocalSettings(prev => ({ ...prev, conversationRetention: value }));
    setHasChanges(true);
  };

  const handlePasswordChange = () => {
    if (passwordData?.new !== passwordData?.confirm) {
      alert('New passwords do not match');
      return;
    }
    if (passwordData?.current !== 'finance123') {
      alert('Current password is incorrect');
      return;
    }
    alert('Password changed successfully');
    setShowPasswordChange(false);
    setPasswordData({ current: '', new: '', confirm: '' });
  };

  const handleTwoFactorToggle = () => {
    setLocalSettings(prev => ({ ...prev, twoFactorEnabled: !prev?.twoFactorEnabled }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSettingsUpdate(localSettings);
    setHasChanges(false);
  };

  const handleAccountDeletion = () => {
    alert('Account deletion request submitted. You will receive a confirmation email within 24 hours.');
    setShowDeleteConfirm(false);
  };

  return (
    <div className="space-y-6">
      {/* Privacy Settings */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Shield" size={20} className="text-success" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Privacy Settings</h3>
              <p className="text-sm text-muted-foreground">Control your data sharing and retention preferences</p>
            </div>
          </div>
          {hasChanges && (
            <Button variant="default" size="sm" onClick={handleSave}>
              Save Changes
            </Button>
          )}
        </div>

        <div className="space-y-6">
          {/* Data Sharing */}
          <div>
            <h4 className="text-md font-medium text-foreground mb-4">Data Sharing Preferences</h4>
            <div className="space-y-4">
              {dataSharingOptions?.map((option) => (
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
                        checked={localSettings?.dataSharing?.[option?.key]}
                        onChange={() => handleDataSharingToggle(option?.key)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation Retention */}
          <div>
            <h4 className="text-md font-medium text-foreground mb-4">Conversation Retention</h4>
            <div className="space-y-3">
              {retentionOptions?.map((option) => (
                <div
                  key={option?.value}
                  onClick={() => handleRetentionChange(option?.value)}
                  className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                    localSettings?.conversationRetention === option?.value
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      localSettings?.conversationRetention === option?.value
                        ? 'border-primary bg-primary' :'border-border'
                    }`}>
                      {localSettings?.conversationRetention === option?.value && (
                        <div className="w-2 h-2 bg-primary-foreground rounded-full m-0.5"></div>
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{option?.label}</div>
                      <div className="text-xs text-muted-foreground">{option?.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Security Settings */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
            <Icon name="Lock" size={20} className="text-destructive" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Security Settings</h3>
            <p className="text-sm text-muted-foreground">Manage your account security and access</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Password Change */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-medium text-foreground">Password</h4>
                <p className="text-xs text-muted-foreground">Last changed 30 days ago</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPasswordChange(!showPasswordChange)}
              >
                Change Password
              </Button>
            </div>

            {showPasswordChange && (
              <div className="space-y-4 pt-4 border-t border-border">
                <input
                  type="password"
                  placeholder="Current Password"
                  value={passwordData?.current}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, current: e?.target?.value }))}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="password"
                  placeholder="New Password"
                  value={passwordData?.new}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, new: e?.target?.value }))}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={passwordData?.confirm}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, confirm: e?.target?.value }))}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <div className="flex space-x-2">
                  <Button variant="default" size="sm" onClick={handlePasswordChange}>
                    Update Password
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowPasswordChange(false)}
                  >
                    Cancel
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Mock credentials: Current password is "finance123"
                </p>
              </div>
            )}
          </div>

          {/* Two-Factor Authentication */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-foreground">Two-Factor Authentication</h4>
                <p className="text-xs text-muted-foreground">
                  {localSettings?.twoFactorEnabled ? 'Enabled' : 'Add an extra layer of security'}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={localSettings?.twoFactorEnabled}
                  onChange={handleTwoFactorToggle}
                />
                <span className={`text-xs ${localSettings?.twoFactorEnabled ? 'text-success' : 'text-muted-foreground'}`}>
                  {localSettings?.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
          </div>

          {/* Active Sessions */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-sm font-medium text-foreground">Active Sessions</h4>
                <p className="text-xs text-muted-foreground">{localSettings?.activeSessions} active sessions</p>
              </div>
              <Button variant="outline" size="sm">
                Manage Sessions
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Current Session (Chrome, Windows)</span>
                <span className="text-success">Active</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Mobile App (iOS)</span>
                <span className="text-muted-foreground">2 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Account Deletion */}
      <div className="bg-card border border-destructive/20 rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
            <Icon name="Trash2" size={20} className="text-destructive" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-destructive">Danger Zone</h3>
            <p className="text-sm text-muted-foreground">Irreversible actions that affect your account</p>
          </div>
        </div>

        <div className="border border-destructive/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-foreground">Delete Account</h4>
              <p className="text-xs text-muted-foreground">
                Permanently delete your account and all associated data
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowDeleteConfirm(true)}
            >
              Delete Account
            </Button>
          </div>
        </div>

        {showDeleteConfirm && (
          <div className="mt-4 p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
            <h4 className="text-sm font-medium text-destructive mb-2">Confirm Account Deletion</h4>
            <p className="text-xs text-muted-foreground mb-4">
              This action cannot be undone. All your conversations, preferences, and account data will be permanently deleted.
            </p>
            <div className="flex space-x-2">
              <Button
                variant="destructive"
                size="sm"
                onClick={handleAccountDeletion}
              >
                Yes, Delete My Account
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrivacySecurity;