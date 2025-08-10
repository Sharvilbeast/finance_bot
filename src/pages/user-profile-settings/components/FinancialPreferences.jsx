import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FinancialPreferences = ({ preferences, onPreferencesUpdate }) => {
  const [localPreferences, setLocalPreferences] = useState({
    goals: preferences?.goals || ['budgeting', 'investing'],
    riskTolerance: preferences?.riskTolerance || 3,
    currency: preferences?.currency || 'USD',
    experienceLevel: preferences?.experienceLevel || 'intermediate'
  });

  const [hasChanges, setHasChanges] = useState(false);

  const financialGoals = [
    { id: 'retirement', label: 'Retirement Planning', icon: 'PiggyBank' },
    { id: 'budgeting', label: 'Budgeting & Saving', icon: 'Calculator' },
    { id: 'investing', label: 'Investment Strategy', icon: 'TrendingUp' },
    { id: 'debt', label: 'Debt Management', icon: 'CreditCard' },
    { id: 'insurance', label: 'Insurance Planning', icon: 'Shield' },
    { id: 'taxes', label: 'Tax Optimization', icon: 'FileText' }
  ];

  const currencies = [
    { value: 'USD', label: 'US Dollar ($)', symbol: '$' },
    { value: 'EUR', label: 'Euro (€)', symbol: '€' },
    { value: 'GBP', label: 'British Pound (£)', symbol: '£' },
    { value: 'CAD', label: 'Canadian Dollar (C$)', symbol: 'C$' },
    { value: 'AUD', label: 'Australian Dollar (A$)', symbol: 'A$' }
  ];

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner', description: 'New to financial planning' },
    { value: 'intermediate', label: 'Intermediate', description: 'Some financial knowledge' },
    { value: 'advanced', label: 'Advanced', description: 'Experienced investor' }
  ];

  const riskLabels = ['Very Conservative', 'Conservative', 'Moderate', 'Aggressive', 'Very Aggressive'];

  const handleGoalToggle = (goalId) => {
    const updatedGoals = localPreferences?.goals?.includes(goalId)
      ? localPreferences?.goals?.filter(g => g !== goalId)
      : [...localPreferences?.goals, goalId];
    
    setLocalPreferences(prev => ({ ...prev, goals: updatedGoals }));
    setHasChanges(true);
  };

  const handleRiskChange = (value) => {
    setLocalPreferences(prev => ({ ...prev, riskTolerance: value }));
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
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Target" size={20} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Financial Preferences</h3>
            <p className="text-sm text-muted-foreground">Customize your financial guidance experience</p>
          </div>
        </div>
        {hasChanges && (
          <Button variant="default" size="sm" onClick={handleSave}>
            Save Changes
          </Button>
        )}
      </div>
      <div className="space-y-8">
        {/* Financial Goals */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Primary Financial Goals</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {financialGoals?.map((goal) => (
              <div
                key={goal?.id}
                onClick={() => handleGoalToggle(goal?.id)}
                className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  localPreferences?.goals?.includes(goal?.id)
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Checkbox
                    checked={localPreferences?.goals?.includes(goal?.id)}
                    onChange={() => handleGoalToggle(goal?.id)}
                  />
                  <Icon name={goal?.icon} size={18} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{goal?.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Tolerance */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Risk Tolerance</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Conservative</span>
              <span>Aggressive</span>
            </div>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="4"
                value={localPreferences?.riskTolerance}
                onChange={(e) => handleRiskChange(parseInt(e?.target?.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                {riskLabels?.map((label, index) => (
                  <span
                    key={index}
                    className={index === localPreferences?.riskTolerance ? 'text-primary font-medium' : ''}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Currency Preference */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Preferred Currency</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currencies?.map((currency) => (
              <div
                key={currency?.value}
                onClick={() => {
                  setLocalPreferences(prev => ({ ...prev, currency: currency?.value }));
                  setHasChanges(true);
                }}
                className={`p-3 border rounded-lg cursor-pointer transition-smooth ${
                  localPreferences?.currency === currency?.value
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{currency?.label}</span>
                  <span className="text-lg font-bold text-primary">{currency?.symbol}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div>
          <h4 className="text-md font-medium text-foreground mb-4">Financial Experience Level</h4>
          <div className="space-y-3">
            {experienceLevels?.map((level) => (
              <div
                key={level?.value}
                onClick={() => {
                  setLocalPreferences(prev => ({ ...prev, experienceLevel: level?.value }));
                  setHasChanges(true);
                }}
                className={`p-4 border rounded-lg cursor-pointer transition-smooth ${
                  localPreferences?.experienceLevel === level?.value
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    localPreferences?.experienceLevel === level?.value
                      ? 'border-primary bg-primary' :'border-border'
                  }`}>
                    {localPreferences?.experienceLevel === level?.value && (
                      <div className="w-2 h-2 bg-primary-foreground rounded-full m-0.5"></div>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{level?.label}</div>
                    <div className="text-xs text-muted-foreground">{level?.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialPreferences;