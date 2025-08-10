import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalculatorCard = ({ calculator, onCalculate, isPopular = false }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-soft-lg transition-smooth">
      {isPopular && (
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
            <Icon name="TrendingUp" size={12} className="mr-1" />
            Popular
          </span>
          <span className="text-xs text-muted-foreground">
            {calculator?.usageCount} uses
          </span>
        </div>
      )}
      <div className="flex items-start space-x-4">
        <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${calculator?.iconBg}`}>
          <Icon name={calculator?.icon} size={24} className={calculator?.iconColor} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {calculator?.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {calculator?.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Clock" size={12} />
              <span>{calculator?.estimatedTime}</span>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onCalculate(calculator)}
              iconName="Calculator"
              iconPosition="left"
              iconSize={16}
            >
              Calculate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalculatorCard;