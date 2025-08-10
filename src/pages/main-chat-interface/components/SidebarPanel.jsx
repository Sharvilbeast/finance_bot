import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SidebarPanel = ({ isVisible = false, onClose = () => {} }) => {
  const [activeTab, setActiveTab] = useState('tools');

  const quickTools = [
    {
      id: 'loan-calculator',
      name: 'Loan Calculator',
      icon: 'Calculator',
      description: 'Calculate monthly payments'
    },
    {
      id: 'budget-planner',
      name: 'Budget Planner',
      icon: 'PieChart',
      description: 'Plan your monthly budget'
    },
    {
      id: 'investment-tracker',
      name: 'Investment Tracker',
      icon: 'TrendingUp',
      description: 'Track your portfolio'
    },
    {
      id: 'tax-estimator',
      name: 'Tax Estimator',
      icon: 'FileText',
      description: 'Estimate tax obligations'
    }
  ];

  const conversationTopics = [
    {
      id: 'emergency-fund',
      title: 'Emergency Fund Planning',
      lastMessage: 'How much should I save?',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 'retirement-401k',
      title: '401(k) Optimization',
      lastMessage: 'Should I increase contributions?',
      timestamp: new Date(Date.now() - 7200000)
    },
    {
      id: 'home-buying',
      title: 'Home Buying Process',
      lastMessage: 'What about down payment?',
      timestamp: new Date(Date.now() - 86400000)
    }
  ];

  const marketData = [
    { symbol: 'S&P 500', value: '4,567.89', change: '+1.2%', positive: true },
    { symbol: 'NASDAQ', value: '14,234.56', change: '+0.8%', positive: true },
    { symbol: 'DOW', value: '34,567.12', change: '-0.3%', positive: false },
    { symbol: 'Gold', value: '$1,987.45', change: '+0.5%', positive: true }
  ];

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  if (!isVisible) return null;

  return (
    <div className="fixed right-0 top-16 bottom-0 w-80 bg-card border-l border-border z-30 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Quick Access</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <Icon name="X" size={20} />
        </Button>
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        {[
          { id: 'tools', label: 'Tools', icon: 'Wrench' },
          { id: 'topics', label: 'Topics', icon: 'MessageSquare' },
          { id: 'market', label: 'Market', icon: 'BarChart3' }
        ]?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex-1 flex items-center justify-center py-3 text-sm font-medium transition-smooth ${
              activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={16} className="mr-2" />
            {tab?.label}
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Tools Tab */}
        {activeTab === 'tools' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground mb-3">Financial Tools</h3>
            {quickTools?.map((tool) => (
              <button
                key={tool?.id}
                className="w-full p-3 bg-muted hover:bg-muted/80 rounded-lg text-left transition-smooth"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={tool?.icon} size={18} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground">{tool?.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{tool?.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Topics Tab */}
        {activeTab === 'topics' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground mb-3">Recent Topics</h3>
            {conversationTopics?.map((topic) => (
              <button
                key={topic?.id}
                className="w-full p-3 bg-muted hover:bg-muted/80 rounded-lg text-left transition-smooth"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">{topic?.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 truncate">{topic?.lastMessage}</p>
                  </div>
                  <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                    {formatTime(topic?.timestamp)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Market Tab */}
        {activeTab === 'market' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground mb-3">Market Overview</h3>
            {marketData?.map((item, index) => (
              <div key={index} className="p-3 bg-muted rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">{item?.symbol}</h4>
                    <p className="text-lg font-semibold text-foreground mt-1">{item?.value}</p>
                  </div>
                  <div className={`text-right ${item?.positive ? 'text-success' : 'text-error'}`}>
                    <div className="flex items-center">
                      <Icon 
                        name={item?.positive ? 'TrendingUp' : 'TrendingDown'} 
                        size={16} 
                        className="mr-1" 
                      />
                      <span className="text-sm font-medium">{item?.change}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SidebarPanel;