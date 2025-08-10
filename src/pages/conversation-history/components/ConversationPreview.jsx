import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationPreview = ({ conversation, onClose, onResume }) => {
  if (!conversation) {
    return (
      <div className="hidden lg:flex flex-col items-center justify-center h-full bg-muted/30 text-muted-foreground">
        <Icon name="MessageCircle" size={48} className="mb-4" />
        <p className="text-lg font-medium">Select a conversation</p>
        <p className="text-sm">Choose a conversation from the list to view details</p>
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTopicColor = (topic) => {
    const colors = {
      'budgeting': 'bg-blue-100 text-blue-800',
      'investing': 'bg-green-100 text-green-800',
      'taxes': 'bg-purple-100 text-purple-800',
      'loans': 'bg-orange-100 text-orange-800',
      'insurance': 'bg-indigo-100 text-indigo-800',
      'retirement': 'bg-emerald-100 text-emerald-800',
      'savings': 'bg-cyan-100 text-cyan-800',
      'credit': 'bg-red-100 text-red-800'
    };
    return colors?.[topic?.toLowerCase()] || 'bg-gray-100 text-gray-800';
  };

  const getConfidenceColor = (rating) => {
    if (rating >= 90) return 'text-green-600';
    if (rating >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="h-full bg-card border-l border-border flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Conversation Details</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="lg:hidden"
        >
          <Icon name="X" size={20} />
        </Button>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Date and Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Started on</span>
            <span className="text-sm font-medium text-foreground">
              {formatDate(conversation?.date)}
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-4 p-3 bg-muted rounded-lg">
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">{conversation?.messageCount}</div>
              <div className="text-xs text-muted-foreground">Messages</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">{conversation?.duration}</div>
              <div className="text-xs text-muted-foreground">Duration</div>
            </div>
            <div className="text-center">
              <div className={`text-lg font-semibold ${getConfidenceColor(conversation?.confidenceRating)}`}>
                {conversation?.confidenceRating}%
              </div>
              <div className="text-xs text-muted-foreground">Confidence</div>
            </div>
          </div>
        </div>

        {/* Topics */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Topics Discussed</h3>
          <div className="flex flex-wrap gap-2">
            {conversation?.topics?.map((topic, index) => (
              <span
                key={index}
                className={`px-3 py-1 rounded-full text-sm font-medium ${getTopicColor(topic)}`}
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Key Discussion Points */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Key Discussion Points</h3>
          <div className="space-y-2">
            {conversation?.keyPoints?.map((point, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                <Icon name="ChevronRight" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Features Used */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Features Used</h3>
          <div className="grid grid-cols-2 gap-3">
            {conversation?.hasCalculations && (
              <div className="flex items-center space-x-2 p-2 bg-primary/10 rounded-lg">
                <Icon name="Calculator" size={16} className="text-primary" />
                <span className="text-sm text-primary font-medium">Calculations</span>
              </div>
            )}
            {conversation?.hasRecommendations && (
              <div className="flex items-center space-x-2 p-2 bg-secondary/10 rounded-lg">
                <Icon name="Lightbulb" size={16} className="text-secondary" />
                <span className="text-sm text-secondary font-medium">Recommendations</span>
              </div>
            )}
            {conversation?.hasCharts && (
              <div className="flex items-center space-x-2 p-2 bg-accent/10 rounded-lg">
                <Icon name="BarChart3" size={16} className="text-accent" />
                <span className="text-sm text-accent font-medium">Charts</span>
              </div>
            )}
            {conversation?.hasDocuments && (
              <div className="flex items-center space-x-2 p-2 bg-purple-100 rounded-lg">
                <Icon name="FileText" size={16} className="text-purple-600" />
                <span className="text-sm text-purple-600 font-medium">Documents</span>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Conversation Summary</h3>
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-foreground leading-relaxed">
              {conversation?.summary}
            </p>
          </div>
        </div>

        {/* Last Message Preview */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Last Message</h3>
          <div className="p-4 bg-card border border-border rounded-lg">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="Bot" size={16} className="text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground">
                  {conversation?.lastMessage}
                </p>
                <span className="text-xs text-muted-foreground mt-2 block">
                  {formatDate(conversation?.lastMessageTime)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer Actions */}
      <div className="p-4 border-t border-border">
        <div className="flex space-x-2">
          <Button
            variant="default"
            onClick={() => onResume(conversation?.id)}
            iconName="MessageCircle"
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            Resume Chat
          </Button>
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConversationPreview;