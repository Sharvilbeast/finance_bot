import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationShell from '../../components/ui/NavigationShell';
import CalculatorCard from './components/CalculatorCard';
import SearchBar from './components/SearchBar';
import RecentCalculations from './components/RecentCalculations';
import CalculatorModal from './components/CalculatorModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const FinancialCalculatorsHub = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCalculator, setSelectedCalculator] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recentCalculations, setRecentCalculations] = useState([]);
  const [filteredCalculators, setFilteredCalculators] = useState([]);

  // Mock user data
  const user = {
    name: "Sharvil Patil",
    email: "sharvil.patil@email.com"
  };

  // Mock calculators data
  const calculators = [
    {
      id: 'mortgage',
      name: 'Mortgage Calculator',
      description: 'Calculate monthly payments, total interest, and amortization schedules for home loans',
      icon: 'Home',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      estimatedTime: '2-3 min',
      usageCount: 1247,
      isPopular: true,
      fields: [
        {
          name: 'loanAmount',
          label: 'Loan Amount',
          type: 'number',
          placeholder: '500000',
          description: 'Total amount you want to borrow'
        },
        {
          name: 'interestRate',
          label: 'Interest Rate (%)',
          type: 'number',
          placeholder: '6.5',
          description: 'Annual interest rate'
        },
        {
          name: 'loanTerm',
          label: 'Loan Term (years)',
          type: 'number',
          placeholder: '30',
          description: 'Number of years to repay'
        },
        {
          name: 'downPayment',
          label: 'Down Payment',
          type: 'number',
          placeholder: '100000',
          description: 'Initial payment amount'
        }
      ]
    },
    {
      id: 'investment',
      name: 'Investment Growth',
      description: 'Project future value of investments with compound interest and regular contributions',
      icon: 'TrendingUp',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      estimatedTime: '1-2 min',
      usageCount: 892,
      isPopular: true,
      fields: [
        {
          name: 'initialInvestment',
          label: 'Initial Investment',
          type: 'number',
          placeholder: '10000',
          description: 'Starting investment amount'
        },
        {
          name: 'monthlyContribution',
          label: 'Monthly Contribution',
          type: 'number',
          placeholder: '500',
          description: 'Amount invested monthly'
        },
        {
          name: 'expectedReturn',
          label: 'Expected Annual Return (%)',
          type: 'number',
          placeholder: '8',
          description: 'Expected yearly return rate'
        },
        {
          name: 'timeHorizon',
          label: 'Time Horizon (years)',
          type: 'number',
          placeholder: '20',
          description: 'Investment duration'
        }
      ]
    },
    {
      id: 'budget',
      name: 'Budget Planner',
      description: 'Create and track monthly budgets with income, expenses, and savings goals',
      icon: 'PieChart',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      estimatedTime: '3-5 min',
      usageCount: 634,
      isPopular: false,
      fields: [
        {
          name: 'monthlyIncome',
          label: 'Monthly Income',
          type: 'number',
          placeholder: '5000',
          description: 'Total monthly income after taxes'
        },
        {
          name: 'fixedExpenses',
          label: 'Fixed Expenses',
          type: 'number',
          placeholder: '2500',
          description: 'Rent, utilities, insurance, etc.'
        },
        {
          name: 'variableExpenses',
          label: 'Variable Expenses',
          type: 'number',
          placeholder: '1200',
          description: 'Food, entertainment, shopping, etc.'
        },
        {
          name: 'savingsGoal',
          label: 'Savings Goal (%)',
          type: 'number',
          placeholder: '20',
          description: 'Percentage of income to save'
        }
      ]
    },
    {
      id: 'loan',
      name: 'Loan Comparison',
      description: 'Compare different loan options with varying terms, rates, and payment structures',
      icon: 'Calculator',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      estimatedTime: '2-4 min',
      usageCount: 456,
      isPopular: false,
      fields: [
        {
          name: 'loanAmount1',
          label: 'Loan Amount (Option 1)',
          type: 'number',
          placeholder: '25000',
          description: 'First loan option amount'
        },
        {
          name: 'rate1',
          label: 'Interest Rate 1 (%)',
          type: 'number',
          placeholder: '7.5',
          description: 'Interest rate for option 1'
        },
        {
          name: 'term1',
          label: 'Term 1 (years)',
          type: 'number',
          placeholder: '5',
          description: 'Repayment term for option 1'
        },
        {
          name: 'loanAmount2',
          label: 'Loan Amount (Option 2)',
          type: 'number',
          placeholder: '25000',
          description: 'Second loan option amount'
        }
      ]
    },
    {
      id: 'retirement',
      name: 'Retirement Savings',
      description: 'Plan for retirement with 401k, IRA contributions, and withdrawal strategies',
      icon: 'Wallet',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      estimatedTime: '3-4 min',
      usageCount: 723,
      isPopular: true,
      fields: [
        {
          name: 'currentAge',
          label: 'Current Age',
          type: 'number',
          placeholder: '35',
          description: 'Your current age'
        },
        {
          name: 'retirementAge',
          label: 'Retirement Age',
          type: 'number',
          placeholder: '65',
          description: 'When you plan to retire'
        },
        {
          name: 'currentSavings',
          label: 'Current Retirement Savings',
          type: 'number',
          placeholder: '50000',
          description: 'Current retirement account balance'
        },
        {
          name: 'monthlyContribution',
          label: 'Monthly Contribution',
          type: 'number',
          placeholder: '800',
          description: 'Monthly retirement savings'
        }
      ]
    },
    {
      id: 'tax',
      name: 'Tax Estimator',
      description: 'Estimate federal and state taxes, deductions, and optimal tax strategies',
      icon: 'FileText',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      estimatedTime: '4-6 min',
      usageCount: 389,
      isPopular: false,
      fields: [
        {
          name: 'annualIncome',
          label: 'Annual Income',
          type: 'number',
          placeholder: '75000',
          description: 'Total annual gross income'
        },
        {
          name: 'filingStatus',
          label: 'Filing Status',
          type: 'text',
          placeholder: 'Single',
          description: 'Single, Married, Head of Household'
        },
        {
          name: 'deductions',
          label: 'Total Deductions',
          type: 'number',
          placeholder: '12000',
          description: 'Standard or itemized deductions'
        },
        {
          name: 'state',
          label: 'State',
          type: 'text',
          placeholder: 'CA',
          description: 'State for tax calculation'
        }
      ]
    }
  ];

  // Mock recent calculations
  const mockRecentCalculations = [
    {
      id: 1,
      name: 'Home Mortgage Analysis',
      type: 'Mortgage Calculator',
      icon: 'Home',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      date: '2 hours ago',
      results: [
        { label: 'Monthly Payment', value: '$2,847.15' },
        { label: 'Total Interest', value: '$524,974.20' }
      ]
    },
    {
      id: 2,
      name: 'Retirement Planning 2025',
      type: 'Retirement Savings',
      icon: 'Wallet',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      date: '1 day ago',
      results: [
        { label: 'Projected Balance', value: '$1,247,892.33' },
        { label: 'Monthly Income', value: '$4,159.64' }
      ]
    },
    {
      id: 3,
      name: 'Investment Portfolio Growth',
      type: 'Investment Growth',
      icon: 'TrendingUp',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      date: '3 days ago',
      results: [
        { label: 'Future Value', value: '$156,789.45' },
        { label: 'Total Gains', value: '$56,789.45' }
      ]
    }
  ];

  // Search suggestions
  const searchSuggestions = [
    'mortgage payment',
    'investment calculator',
    'retirement planning',
    'loan comparison',
    'budget planner',
    'tax estimator',
    'compound interest',
    'amortization schedule',
    'savings goal',
    'debt payoff'
  ];

  useEffect(() => {
    // Filter calculators based on search query
    if (searchQuery?.trim() === '') {
      setFilteredCalculators(calculators);
    } else {
      const filtered = calculators?.filter(calc =>
        calc?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        calc?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
      setFilteredCalculators(filtered);
    }
  }, [searchQuery]);

  useEffect(() => {
    // Load recent calculations from localStorage
    const saved = localStorage.getItem('recentCalculations');
    if (saved) {
      setRecentCalculations(JSON.parse(saved));
    } else {
      setRecentCalculations(mockRecentCalculations);
    }
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleCalculate = (calculator) => {
    setSelectedCalculator(calculator);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCalculator(null);
  };

  const handleSaveCalculation = (calculationData) => {
    const updatedCalculations = [calculationData, ...recentCalculations?.slice(0, 9)];
    setRecentCalculations(updatedCalculations);
    localStorage.setItem('recentCalculations', JSON.stringify(updatedCalculations));
  };

  const handleRecalculate = (calculation) => {
    const calculator = calculators?.find(calc => calc?.name === calculation?.type);
    if (calculator) {
      setSelectedCalculator(calculator);
      setIsModalOpen(true);
    }
  };

  const handleShareToChat = (context) => {
    // Navigate to chat with pre-populated context
    navigate('/main-chat-interface', { 
      state: { 
        prefilledMessage: context 
      } 
    });
  };

  // Sort calculators - popular first
  const sortedCalculators = [...filteredCalculators]?.sort((a, b) => {
    if (a?.isPopular && !b?.isPopular) return -1;
    if (!a?.isPopular && b?.isPopular) return 1;
    return b?.usageCount - a?.usageCount;
  });

  return (
    <NavigationShell user={user}>
      <div className="min-h-screen bg-background">
        {/* Header Section */}
        <div className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
              <button
                onClick={() => navigate('/main-chat-interface')}
                className="hover:text-foreground transition-smooth"
              >
                Chat
              </button>
              <Icon name="ChevronRight" size={16} />
              <span className="text-foreground font-medium">Financial Tools</span>
            </nav>

            {/* Title and Description */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-3">
                Financial Calculators Hub
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Access powerful calculation tools for loans, investments, budgets, and retirement planning. 
                Get instant results and ask our AI for personalized advice based on your calculations.
              </p>
            </div>

            {/* Search Bar */}
            <SearchBar
              onSearch={handleSearch}
              suggestions={searchSuggestions}
              className="max-w-2xl"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Calculators Grid */}
            <div className="xl:col-span-2">
              {searchQuery && (
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground">
                    {filteredCalculators?.length} calculator{filteredCalculators?.length !== 1 ? 's' : ''} found for "{searchQuery}"
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sortedCalculators?.map((calculator) => (
                  <CalculatorCard
                    key={calculator?.id}
                    calculator={calculator}
                    onCalculate={handleCalculate}
                    isPopular={calculator?.isPopular}
                  />
                ))}
              </div>

              {filteredCalculators?.length === 0 && searchQuery && (
                <div className="text-center py-12">
                  <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mx-auto mb-4">
                    <Icon name="Search" size={24} className="text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">No calculators found</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Try searching for "mortgage", "investment", "budget", or "retirement"
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSearchQuery('')}
                    iconName="RefreshCw"
                    iconPosition="left"
                  >
                    Show All Calculators
                  </Button>
                </div>
              )}
            </div>

            {/* Recent Calculations Sidebar */}
            <div className="xl:col-span-1">
              <RecentCalculations
                calculations={recentCalculations}
                onRecalculate={handleRecalculate}
                onShareToChat={handleShareToChat}
              />
            </div>
          </div>
        </div>

        {/* Calculator Modal */}
        <CalculatorModal
          calculator={selectedCalculator}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveCalculation}
          onShareToChat={handleShareToChat}
        />
      </div>
    </NavigationShell>
  );
};

export default FinancialCalculatorsHub;