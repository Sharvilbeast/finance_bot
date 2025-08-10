import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentCalculations = ({ calculations, onRecalculate, onShareToChat, className = '' }) => {
  if (!calculations || calculations?.length === 0) {
    return (
      <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
        <div className="text-center py-8">
          <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mx-auto mb-4">
            <Icon name="Calculator" size={24} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No Recent Calculations</h3>
          <p className="text-sm text-muted-foreground">
            Your calculation history will appear here once you start using our tools.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Calculations</h2>
          <Button variant="ghost" size="sm" iconName="History" iconSize={16}>
            View All
          </Button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {calculations?.map((calculation) => (
          <div key={calculation?.id} className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${calculation?.iconBg}`}>
                  <Icon name={calculation?.icon} size={20} className={calculation?.iconColor} />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{calculation?.name}</h3>
                  <p className="text-sm text-muted-foreground">{calculation?.type}</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{calculation?.date}</span>
            </div>
            
            <div className="bg-muted rounded-lg p-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                {calculation?.results?.map((result, index) => (
                  <div key={index}>
                    <p className="text-xs text-muted-foreground mb-1">{result?.label}</p>
                    <p className="text-sm font-semibold text-foreground">{result?.value}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onRecalculate(calculation)}
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={14}
              >
                Recalculate
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onShareToChat(calculation)}
                iconName="MessageCircle"
                iconPosition="left"
                iconSize={14}
              >
                Ask AI
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentCalculations;