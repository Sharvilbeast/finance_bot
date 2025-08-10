import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DataManagement = ({ onExportData }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportType, setExportType] = useState('all');
  const [isExporting, setIsExporting] = useState(false);

  const exportFormats = [
    { value: 'pdf', label: 'PDF Document', icon: 'FileText', description: 'Formatted document with conversations' },
    { value: 'json', label: 'JSON Data', icon: 'Code', description: 'Raw data in JSON format' },
    { value: 'csv', label: 'CSV File', icon: 'Table', description: 'Spreadsheet-compatible format' },
    { value: 'txt', label: 'Text File', icon: 'File', description: 'Plain text format' }
  ];

  const exportTypes = [
    { value: 'all', label: 'Complete Account Data', description: 'All conversations, preferences, and account info' },
    { value: 'conversations', label: 'Conversations Only', description: 'Chat history and messages' },
    { value: 'preferences', label: 'Settings & Preferences', description: 'Account settings and configurations' },
    { value: 'statistics', label: 'Usage Statistics', description: 'Activity data and insights' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    setTimeout(() => {
      const exportData = {
        format: exportFormat,
        type: exportType,
        timestamp: new Date()?.toISOString(),
        filename: `financebot-export-${Date.now()}.${exportFormat}`
      };
      
      onExportData?.(exportData);
      alert(`Export completed! Your ${exportFormat?.toUpperCase()} file has been generated.`);
      setIsExporting(false);
    }, 2000);
  };

  const dataCategories = [
    {
      category: 'Personal Information',
      items: ['Profile details', 'Contact information', 'Account preferences'],
      size: '2.3 KB',
      icon: 'User'
    },
    {
      category: 'Conversation History',
      items: ['247 conversations', '1,834 messages', 'Chat metadata'],
      size: '15.7 MB',
      icon: 'MessageCircle'
    },
    {
      category: 'Financial Preferences',
      items: ['Goals and objectives', 'Risk tolerance', 'Currency settings'],
      size: '1.1 KB',
      icon: 'Target'
    },
    {
      category: 'Usage Analytics',
      items: ['Activity logs', 'Session data', 'Performance metrics'],
      size: '4.2 KB',
      icon: 'BarChart3'
    },
    {
      category: 'Security Settings',
      items: ['Login history', 'Device information', 'Security preferences'],
      size: '856 B',
      icon: 'Shield'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Data Overview */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Database" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Data Overview</h3>
            <p className="text-sm text-muted-foreground">View and manage your stored data</p>
          </div>
        </div>

        <div className="space-y-4">
          {dataCategories?.map((category) => (
            <div
              key={category?.category}
              className="flex items-start space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
                <Icon name={category?.icon} size={18} className="text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">{category?.category}</h4>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                    {category?.size}
                  </span>
                </div>
                <div className="space-y-1">
                  {category?.items?.map((item, index) => (
                    <div key={index} className="text-xs text-muted-foreground">
                      • {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-foreground">Total Data Size</h4>
              <p className="text-xs text-muted-foreground">All categories combined</p>
            </div>
            <div className="text-lg font-bold text-primary">23.4 MB</div>
          </div>
        </div>
      </div>
      {/* Export Data */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Download" size={20} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Export Your Data</h3>
            <p className="text-sm text-muted-foreground">Download your account data in various formats</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Export Type Selection */}
          <div>
            <h4 className="text-md font-medium text-foreground mb-4">What to Export</h4>
            <div className="space-y-3">
              {exportTypes?.map((type) => (
                <div
                  key={type?.value}
                  onClick={() => setExportType(type?.value)}
                  className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                    exportType === type?.value
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      exportType === type?.value
                        ? 'border-primary bg-primary' :'border-border'
                    }`}>
                      {exportType === type?.value && (
                        <div className="w-2 h-2 bg-primary-foreground rounded-full m-0.5"></div>
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{type?.label}</div>
                      <div className="text-xs text-muted-foreground">{type?.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Format Selection */}
          <div>
            <h4 className="text-md font-medium text-foreground mb-4">Export Format</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {exportFormats?.map((format) => (
                <div
                  key={format?.value}
                  onClick={() => setExportFormat(format?.value)}
                  className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                    exportFormat === format?.value
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={format?.icon} size={20} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground">{format?.label}</div>
                      <div className="text-xs text-muted-foreground">{format?.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Export Button */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <h4 className="text-sm font-medium text-foreground">Ready to Export</h4>
              <p className="text-xs text-muted-foreground">
                Export {exportTypes?.find(t => t?.value === exportType)?.label?.toLowerCase()} as {exportFormat?.toUpperCase()}
              </p>
            </div>
            <Button
              variant="default"
              onClick={handleExport}
              loading={isExporting}
              iconName="Download"
              iconPosition="left"
            >
              {isExporting ? 'Exporting...' : 'Export Data'}
            </Button>
          </div>
        </div>
      </div>
      {/* Data Portability */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="RefreshCw" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Data Portability</h3>
            <p className="text-sm text-muted-foreground">Import and transfer your data</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <h4 className="text-sm font-medium text-foreground">Import Conversations</h4>
              <p className="text-xs text-muted-foreground">Upload conversation history from other platforms</p>
            </div>
            <Button variant="outline" size="sm" iconName="Upload">
              Import
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <h4 className="text-sm font-medium text-foreground">Backup Settings</h4>
              <p className="text-xs text-muted-foreground">Create a backup of your preferences and settings</p>
            </div>
            <Button variant="outline" size="sm" iconName="Save">
              Backup
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <h4 className="text-sm font-medium text-foreground">Sync Across Devices</h4>
              <p className="text-xs text-muted-foreground">Keep your data synchronized across all devices</p>
            </div>
            <Button variant="outline" size="sm" iconName="Smartphone">
              Sync
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataManagement;