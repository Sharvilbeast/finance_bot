import React from 'react';
import Icon from '../../../components/AppIcon';

const AccountStatistics = ({ statistics }) => {
  const stats = statistics || {
    totalConversations: 247,
    totalMessages: 1834,
    favoriteTopics: ['Investment Strategy', 'Budgeting', 'Retirement Planning'],
    usageInsights: {
      mostActiveDay: 'Tuesday',
      averageSessionLength: '12 minutes',
      totalTimeSpent: '48 hours'
    },
    monthlyUsage: [
      { month: 'Aug', conversations: 45, messages: 312 },
      { month: 'Sep', conversations: 52, messages: 389 },
      { month: 'Oct', conversations: 38, messages: 267 },
      { month: 'Nov', conversations: 61, messages: 445 },
      { month: 'Dec', conversations: 51, messages: 421 }
    ]
  };

  const topicIcons = {
    'Investment Strategy': 'TrendingUp',
    'Budgeting': 'Calculator',
    'Retirement Planning': 'PiggyBank',
    'Debt Management': 'CreditCard',
    'Tax Planning': 'FileText',
    'Insurance': 'Shield'
  };

  const maxConversations = Math.max(...stats?.monthlyUsage?.map(m => m?.conversations));

  return (
    <div className="bg-card border border-border rounded-xl p-6 mb-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="BarChart3" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Account Statistics</h3>
          <p className="text-sm text-muted-foreground">Your FinanceBot usage insights and activity</p>
        </div>
      </div>
      <div className="space-y-6">
        {/* Overview Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-1">{stats?.totalConversations}</div>
            <div className="text-xs text-muted-foreground">Total Conversations</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-secondary mb-1">{stats?.totalMessages}</div>
            <div className="text-xs text-muted-foreground">Messages Exchanged</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent mb-1">{stats?.usageInsights?.totalTimeSpent}</div>
            <div className="text-xs text-muted-foreground">Time Spent</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-success mb-1">{stats?.usageInsights?.averageSessionLength}</div>
            <div className="text-xs text-muted-foreground">Avg Session</div>
          </div>
        </div>

        {/* Favorite Topics */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Most Discussed Topics</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {stats?.favoriteTopics?.map((topic, index) => (
              <div
                key={topic}
                className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg"
              >
                <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                  <Icon name={topicIcons?.[topic] || 'MessageCircle'} size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">{topic}</div>
                  <div className="text-xs text-muted-foreground">#{index + 1} most discussed</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Insights */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Usage Insights</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg">
                <Icon name="Calendar" size={18} className="text-accent" />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">Most Active Day</div>
                <div className="text-xs text-muted-foreground">{stats?.usageInsights?.mostActiveDay}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-lg">
                <Icon name="Clock" size={18} className="text-success" />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">Peak Usage Time</div>
                <div className="text-xs text-muted-foreground">2:00 PM - 4:00 PM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Activity Chart */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Monthly Activity</h4>
          <div className="space-y-4">
            {stats?.monthlyUsage?.map((month) => (
              <div key={month?.month} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-muted-foreground">
                  {month?.month}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Conversations</span>
                    <span className="text-xs font-medium text-foreground">{month?.conversations}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-smooth"
                      style={{ width: `${(month?.conversations / maxConversations) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement Badges */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Achievements</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
              <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mb-2">
                <Icon name="Star" size={16} className="text-accent" />
              </div>
              <div className="text-xs font-medium text-foreground text-center">Early Adopter</div>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center mb-2">
                <Icon name="MessageCircle" size={16} className="text-success" />
              </div>
              <div className="text-xs font-medium text-foreground text-center">Conversationalist</div>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                <Icon name="TrendingUp" size={16} className="text-primary" />
              </div>
              <div className="text-xs font-medium text-foreground text-center">Investor</div>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted/50 rounded-lg">
              <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center mb-2">
                <Icon name="Target" size={16} className="text-secondary" />
              </div>
              <div className="text-xs font-medium text-foreground text-center">Goal Setter</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountStatistics;