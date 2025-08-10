import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationCard = ({ 
  conversation, 
  onClick, 
  onFavorite, 
  onExport, 
  onDelete,
  isSelected = false 
}) => {
  const formatDate = (date) => {
    const now = new Date();
    const conversationDate = new Date(date);
    const diffInHours = Math.abs(now - conversationDate) / 36e5;
    
    if (diffInHours < 24) {
      return conversationDate?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } else if (diffInHours < 168) {
      return conversationDate?.toLocaleDateString('en-US', { 
        weekday: 'short' 
      });
    } else {
      return conversationDate?.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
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
    <div 
      className={`bg-card border border-border rounded-lg p-4 cursor-pointer transition-smooth hover:shadow-soft-lg ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-foreground">
            {formatDate(conversation?.date)}
          </span>
          {conversation?.isFavorite && (
            <Icon name="Star" size={14} className="text-yellow-500 fill-current" />
          )}
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e?.stopPropagation();
              onFavorite(conversation?.id);
            }}
            className="h-8 w-8"
          >
            <Icon 
              name="Star" 
              size={14} 
              className={conversation?.isFavorite ? 'text-yellow-500 fill-current' : 'text-muted-foreground'} 
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e?.stopPropagation();
              onExport(conversation?.id);
            }}
            className="h-8 w-8"
          >
            <Icon name="Download" size={14} className="text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e?.stopPropagation();
              onDelete(conversation?.id);
            }}
            className="h-8 w-8"
          >
            <Icon name="Trash2" size={14} className="text-muted-foreground hover:text-destructive" />
          </Button>
        </div>
      </div>
      {/* Topic Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {conversation?.topics?.map((topic, index) => (
          <span
            key={index}
            className={`px-2 py-1 rounded-full text-xs font-medium ${getTopicColor(topic)}`}
          >
            {topic}
          </span>
        ))}
      </div>
      {/* Key Discussion Points */}
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-foreground mb-2">Key Points:</h3>
        <ul className="space-y-1">
          {conversation?.keyPoints?.slice(0, 2)?.map((point, index) => (
            <li key={index} className="flex items-start space-x-2">
              <Icon name="ChevronRight" size={12} className="text-muted-foreground mt-0.5 flex-shrink-0" />
              <span className="text-xs text-muted-foreground line-clamp-1">{point}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* Last Message Preview */}
      <div className="mb-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {conversation?.lastMessage}
        </p>
      </div>
      {/* Footer Stats */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="MessageCircle" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{conversation?.messageCount}</span>
          </div>
          {conversation?.hasCalculations && (
            <div className="flex items-center space-x-1">
              <Icon name="Calculator" size={14} className="text-primary" />
              <span className="text-xs text-primary">Calculations</span>
            </div>
          )}
          {conversation?.hasRecommendations && (
            <div className="flex items-center space-x-1">
              <Icon name="Lightbulb" size={14} className="text-secondary" />
              <span className="text-xs text-secondary">Advice</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="TrendingUp" size={14} className={getConfidenceColor(conversation?.confidenceRating)} />
          <span className={`text-xs font-medium ${getConfidenceColor(conversation?.confidenceRating)}`}>
            {conversation?.confidenceRating}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default ConversationCard;