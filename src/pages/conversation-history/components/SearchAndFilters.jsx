import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchAndFilters = ({ 
  searchQuery, 
  onSearchChange, 
  activeFilters, 
  onFilterChange,
  onDateRangeChange,
  dateRange 
}) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filterOptions = [
    { id: 'all', label: 'All', icon: 'MessageCircle' },
    { id: 'budgeting', label: 'Budgeting', icon: 'PieChart' },
    { id: 'investing', label: 'Investing', icon: 'TrendingUp' },
    { id: 'taxes', label: 'Taxes', icon: 'FileText' },
    { id: 'loans', label: 'Loans', icon: 'CreditCard' },
    { id: 'insurance', label: 'Insurance', icon: 'Shield' },
    { id: 'retirement', label: 'Retirement', icon: 'Clock' },
    { id: 'savings', label: 'Savings', icon: 'Piggy Bank' }
  ];

  const dateRangeOptions = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'quarter', label: 'This Quarter' },
    { id: 'year', label: 'This Year' },
    { id: 'custom', label: 'Custom Range' }
  ];

  const suggestions = [
    'budget planning',
    'investment portfolio',
    'tax deductions',
    'mortgage calculator',
    'retirement savings',
    'emergency fund',
    'credit score',
    'insurance coverage'
  ];

  const handleSearchInput = (e) => {
    const value = e?.target?.value;
    onSearchChange(value);
    
    if (value?.length > 0) {
      const filtered = suggestions?.filter(suggestion =>
        suggestion?.toLowerCase()?.includes(value?.toLowerCase())
      );
      setSearchSuggestions(filtered?.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    onSearchChange(suggestion);
    setShowSuggestions(false);
  };

  const handleFilterClick = (filterId) => {
    if (filterId === 'all') {
      onFilterChange([]);
    } else {
      const newFilters = activeFilters?.includes(filterId)
        ? activeFilters?.filter(f => f !== filterId)
        : [...activeFilters, filterId];
      onFilterChange(newFilters);
    }
  };

  const clearAllFilters = () => {
    onFilterChange([]);
    onSearchChange('');
    onDateRangeChange('all');
  };

  return (
    <div className="bg-card border-b border-border p-4 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <div className="relative">
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <Input
            type="search"
            placeholder="Search conversations, topics, or keywords..."
            value={searchQuery}
            onChange={handleSearchInput}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                onSearchChange('');
                setShowSuggestions(false);
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
            >
              <Icon name="X" size={14} />
            </Button>
          )}
        </div>

        {/* Search Suggestions */}
        {showSuggestions && searchSuggestions?.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-soft-lg z-50">
            {searchSuggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="flex items-center w-full px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth first:rounded-t-lg last:rounded-b-lg"
              >
                <Icon name="Search" size={14} className="mr-2 text-muted-foreground" />
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {filterOptions?.map((filter) => {
          const isActive = filter?.id === 'all' 
            ? activeFilters?.length === 0 
            : activeFilters?.includes(filter?.id);
          
          return (
            <Button
              key={filter?.id}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterClick(filter?.id)}
              iconName={filter?.icon}
              iconPosition="left"
              iconSize={14}
              className="text-xs"
            >
              {filter?.label}
            </Button>
          );
        })}
      </div>
      {/* Advanced Filters Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
          iconName={showAdvancedFilters ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          iconSize={14}
        >
          Advanced Filters
        </Button>

        {(activeFilters?.length > 0 || searchQuery || dateRange !== 'all') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            iconName="X"
            iconPosition="left"
            iconSize={14}
            className="text-muted-foreground"
          >
            Clear All
          </Button>
        )}
      </div>
      {/* Advanced Filters Panel */}
      {showAdvancedFilters && (
        <div className="border-t border-border pt-4 space-y-4">
          {/* Date Range Filter */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Date Range
            </label>
            <div className="flex flex-wrap gap-2">
              {dateRangeOptions?.map((option) => (
                <Button
                  key={option?.id}
                  variant={dateRange === option?.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => onDateRangeChange(option?.id)}
                  className="text-xs"
                >
                  {option?.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Date Range Inputs */}
          {dateRange === 'custom' && (
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="date"
                label="From Date"
                className="text-sm"
              />
              <Input
                type="date"
                label="To Date"
                className="text-sm"
              />
            </div>
          )}

          {/* Additional Filters */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Conversation Type
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm text-foreground">With Calculations</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm text-foreground">With Recommendations</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm text-foreground">Favorites Only</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Confidence Rating
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm text-foreground">High (90%+)</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm text-foreground">Medium (70-89%)</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm text-foreground">Low (&lt;70%)</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Click outside to close suggestions */}
      {showSuggestions && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
};

export default SearchAndFilters;