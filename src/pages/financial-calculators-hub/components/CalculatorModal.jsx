import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CalculatorModal = ({ calculator, isOpen, onClose, onSave, onShareToChat }) => {
  const [inputs, setInputs] = useState({});
  const [results, setResults] = useState(null);
  const [calculationName, setCalculationName] = useState('');

  useEffect(() => {
    if (calculator && isOpen) {
      // Initialize inputs based on calculator type
      const initialInputs = {};
      calculator?.fields?.forEach(field => {
        initialInputs[field.name] = field?.defaultValue || '';
      });
      setInputs(initialInputs);
      setCalculationName(`${calculator?.name} - ${new Date()?.toLocaleDateString()}`);
      setResults(null);
    }
  }, [calculator, isOpen]);

  const handleInputChange = (fieldName, value) => {
    setInputs(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const calculateResults = () => {
    if (!calculator) return;

    // Mock calculation logic based on calculator type
    let calculatedResults = {};

    switch (calculator?.id) {
      case 'mortgage':
        const principal = parseFloat(inputs?.loanAmount) || 0;
        const rate = (parseFloat(inputs?.interestRate) || 0) / 100 / 12;
        const payments = (parseFloat(inputs?.loanTerm) || 0) * 12;
        
        if (principal > 0 && rate > 0 && payments > 0) {
          const monthlyPayment = principal * (rate * Math.pow(1 + rate, payments)) / (Math.pow(1 + rate, payments) - 1);
          const totalPayment = monthlyPayment * payments;
          const totalInterest = totalPayment - principal;
          
          calculatedResults = {
            monthlyPayment: `$${monthlyPayment?.toFixed(2)}`,
            totalPayment: `$${totalPayment?.toFixed(2)}`,
            totalInterest: `$${totalInterest?.toFixed(2)}`,
            principalAmount: `$${principal?.toFixed(2)}`
          };
        }
        break;

      case 'investment':
        const initialAmount = parseFloat(inputs?.initialInvestment) || 0;
        const monthlyContribution = parseFloat(inputs?.monthlyContribution) || 0;
        const annualReturn = (parseFloat(inputs?.expectedReturn) || 0) / 100;
        const years = parseFloat(inputs?.timeHorizon) || 0;
        
        if (initialAmount >= 0 && years > 0) {
          const futureValue = initialAmount * Math.pow(1 + annualReturn, years) + 
                             monthlyContribution * ((Math.pow(1 + annualReturn/12, years * 12) - 1) / (annualReturn/12));
          const totalContributions = initialAmount + (monthlyContribution * years * 12);
          const totalGains = futureValue - totalContributions;
          
          calculatedResults = {
            futureValue: `$${futureValue?.toFixed(2)}`,
            totalContributions: `$${totalContributions?.toFixed(2)}`,
            totalGains: `$${totalGains?.toFixed(2)}`,
            annualizedReturn: `${((futureValue / totalContributions - 1) * 100 / years)?.toFixed(2)}%`
          };
        }
        break;

      default:
        calculatedResults = {
          result1: '$1,234.56',
          result2: '15.2%',
          result3: '$45,678.90'
        };
    }

    setResults(calculatedResults);
  };

  const handleSave = () => {
    if (results && calculationName?.trim()) {
      const calculationData = {
        id: Date.now(),
        name: calculationName?.trim(),
        type: calculator?.name,
        icon: calculator?.icon,
        iconBg: calculator?.iconBg,
        iconColor: calculator?.iconColor,
        inputs,
        results: Object.entries(results)?.map(([key, value]) => ({
          label: key?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase()),
          value
        })),
        date: new Date()?.toLocaleDateString(),
        timestamp: new Date()?.toISOString()
      };
      
      onSave(calculationData);
      onClose();
    }
  };

  const handleShareToChat = () => {
    if (results) {
      const context = `I just calculated ${calculator?.name?.toLowerCase()} with these results:\n${Object.entries(results)?.map(([key, value]) => `${key}: ${value}`)?.join('\n')}\n\nCan you help me understand these numbers and provide advice?`;
      onShareToChat(context);
      onClose();
    }
  };

  if (!isOpen || !calculator) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-lg shadow-soft-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${calculator?.iconBg}`}>
              <Icon name={calculator?.icon} size={20} className={calculator?.iconColor} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{calculator?.name}</h2>
              <p className="text-sm text-muted-foreground">{calculator?.description}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <h3 className="text-md font-semibold text-foreground mb-4">Input Parameters</h3>
                
                {calculator?.fields?.map((field) => (
                  <Input
                    key={field?.name}
                    label={field?.label}
                    type={field?.type}
                    placeholder={field?.placeholder}
                    value={inputs?.[field?.name] || ''}
                    onChange={(e) => handleInputChange(field?.name, e?.target?.value)}
                    description={field?.description}
                  />
                ))}
                
                <Button
                  variant="default"
                  onClick={calculateResults}
                  iconName="Calculator"
                  iconPosition="left"
                  fullWidth
                  className="mt-6"
                >
                  Calculate
                </Button>
              </div>

              {/* Results Section */}
              <div className="space-y-4">
                <h3 className="text-md font-semibold text-foreground mb-4">Results</h3>
                
                {results ? (
                  <div className="space-y-4">
                    <div className="bg-muted rounded-lg p-4">
                      <div className="grid grid-cols-1 gap-4">
                        {Object.entries(results)?.map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">
                              {key?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase())}:
                            </span>
                            <span className="text-lg font-semibold text-foreground">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Input
                        label="Save as"
                        placeholder="Enter calculation name"
                        value={calculationName}
                        onChange={(e) => setCalculationName(e?.target?.value)}
                      />
                      
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          onClick={handleSave}
                          iconName="Save"
                          iconPosition="left"
                          disabled={!calculationName?.trim()}
                          className="flex-1"
                        >
                          Save
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={handleShareToChat}
                          iconName="MessageCircle"
                          iconPosition="left"
                          className="flex-1"
                        >
                          Ask AI
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-muted rounded-lg p-8 text-center">
                    <Icon name="Calculator" size={32} className="text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      Enter your parameters and click Calculate to see results
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalculatorModal;