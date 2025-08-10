import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters = false, onClearFilters }) => {
  const navigate = useNavigate();

  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="Search" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No conversations found</h3>
        <p className="text-sm text-muted-foreground text-center mb-6 max-w-md">
          We couldn't find any conversations matching your current filters. Try adjusting your search criteria or clearing the filters.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            iconSize={16}
          >
            Clear Filters
          </Button>
          <Button
            variant="default"
            onClick={() => navigate('/main-chat-interface')}
            iconName="MessageCircle"
            iconPosition="left"
            iconSize={16}
          >
            Start New Chat
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <Icon name="MessageCircle" size={32} className="text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-3">No conversations yet</h3>
      <p className="text-sm text-muted-foreground text-center mb-8 max-w-md">
        Start your first conversation with FinanceBot to get personalized financial guidance. Your chat history will appear here for easy reference.
      </p>
      
      <div className="space-y-4 w-full max-w-sm">
        <Button
          variant="default"
          onClick={() => navigate('/main-chat-interface')}
          iconName="MessageCircle"
          iconPosition="left"
          iconSize={16}
          fullWidth
        >
          Start Your First Chat
        </Button>
        
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-3">Or explore our financial tools</p>
          <Button
            variant="outline"
            onClick={() => navigate('/financial-calculators-hub')}
            iconName="Calculator"
            iconPosition="left"
            iconSize={16}
            fullWidth
          >
            Financial Calculators
          </Button>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
        <div className="text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Search" size={20} className="text-blue-600" />
          </div>
          <h4 className="text-sm font-medium text-foreground mb-1">Smart Search</h4>
          <p className="text-xs text-muted-foreground">Find conversations by keywords, topics, or dates</p>
        </div>
        
        <div className="text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Star" size={20} className="text-green-600" />
          </div>
          <h4 className="text-sm font-medium text-foreground mb-1">Favorites</h4>
          <p className="text-xs text-muted-foreground">Mark important conversations for quick access</p>
        </div>
        
        <div className="text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Download" size={20} className="text-purple-600" />
          </div>
          <h4 className="text-sm font-medium text-foreground mb-1">Export</h4>
          <p className="text-xs text-muted-foreground">Download conversations as PDF for your records</p>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;