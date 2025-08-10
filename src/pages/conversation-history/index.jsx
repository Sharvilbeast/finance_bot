import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationShell from '../../components/ui/NavigationShell';
import ConversationCard from './components/ConversationCard';
import SearchAndFilters from './components/SearchAndFilters';
import ConversationPreview from './components/ConversationPreview';
import EmptyState from './components/EmptyState';
import LoadingSkeleton from './components/LoadingSkeleton';
import Button from '../../components/ui/Button';


const ConversationHistory = () => {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [dateRange, setDateRange] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  // Mock user data
  const mockUser = {
    id: 1,
    name: "Sharvil Patil",
    email: "sharvil.patil@email.com"
  };

  // Mock conversation data
  const mockConversations = [
    {
      id: 1,
      date: new Date('2025-01-08T14:30:00'),
      lastMessageTime: new Date('2025-01-08T15:45:00'),
      topics: ['budgeting', 'savings'],
      keyPoints: [
        'Created monthly budget plan with 50/30/20 rule',
        'Set up emergency fund goal of $10,000',
        'Identified areas to reduce monthly expenses by $300'
      ],
      lastMessage: `Based on your income and expenses, I recommend starting with a $500 monthly contribution to your emergency fund. This will help you reach your $10,000 goal in about 18 months.`,
      messageCount: 24,
      duration: '1h 15m',
      confidenceRating: 92,
      hasCalculations: true,
      hasRecommendations: true,
      hasCharts: true,
      hasDocuments: false,
      isFavorite: true,
      summary: `Comprehensive budgeting session where we analyzed your monthly income and expenses, created a personalized budget using the 50/30/20 rule, and established an emergency fund savings plan. We identified potential cost-cutting measures and set realistic financial goals.`
    },
    {
      id: 2,
      date: new Date('2025-01-07T10:15:00'),
      lastMessageTime: new Date('2025-01-07T11:30:00'),
      topics: ['investing', 'retirement'],
      keyPoints: [
        'Discussed 401(k) contribution optimization',
        'Explored Roth IRA vs Traditional IRA options',
        'Calculated retirement savings projections'
      ],
      lastMessage: `For your age and income level, I suggest maximizing your 401(k) match first, then contributing to a Roth IRA. This strategy will give you tax diversification in retirement.`,
      messageCount: 18,
      duration: '1h 15m',
      confidenceRating: 88,
      hasCalculations: true,
      hasRecommendations: true,
      hasCharts: true,
      hasDocuments: true,
      isFavorite: false,
      summary: `Retirement planning discussion focused on optimizing tax-advantaged accounts. We compared different retirement account options and created a contribution strategy based on your current financial situation and long-term goals.`
    },
    {
      id: 3,
      date: new Date('2025-01-06T16:20:00'),
      lastMessageTime: new Date('2025-01-06T16:45:00'),
      topics: ['taxes', 'deductions'],
      keyPoints: [
        'Reviewed potential tax deductions for 2024',
        'Discussed home office deduction eligibility',
        'Planned charitable contribution strategy'
      ],
      lastMessage: `Remember to keep all receipts for your home office expenses. Based on your 200 sq ft office space, you could deduct approximately $1,000 using the simplified method.`,
      messageCount: 12,
      duration: '25m',
      confidenceRating: 85,
      hasCalculations: true,
      hasRecommendations: true,
      hasCharts: false,
      hasDocuments: true,
      isFavorite: true,
      summary: `Tax planning session covering deduction opportunities and strategies to minimize tax liability. We reviewed home office deduction requirements and discussed timing of charitable contributions for maximum tax benefit.`
    },
    {
      id: 4,
      date: new Date('2025-01-05T13:10:00'),
      lastMessageTime: new Date('2025-01-05T13:35:00'),
      topics: ['loans', 'mortgage'],
      keyPoints: [
        'Analyzed mortgage refinancing options',
        'Compared current rate vs market rates',
        'Calculated potential monthly savings'
      ],
      lastMessage: `With current rates at 6.8% and your current mortgage at 7.2%, refinancing could save you approximately $180 per month. However, consider the closing costs of $3,500.`,
      messageCount: 15,
      duration: '25m',
      confidenceRating: 90,
      hasCalculations: true,
      hasRecommendations: true,
      hasCharts: true,
      hasDocuments: false,
      isFavorite: false,
      summary: `Mortgage refinancing analysis including rate comparison, closing cost evaluation, and break-even calculations. We determined the optimal timing and potential savings from refinancing your current mortgage.`
    },
    {
      id: 5,
      date: new Date('2025-01-04T09:45:00'),
      lastMessageTime: new Date('2025-01-04T10:20:00'),
      topics: ['insurance', 'life insurance'],
      keyPoints: [
        'Evaluated life insurance coverage needs',
        'Compared term vs whole life insurance',
        'Calculated coverage amount based on income replacement'
      ],
      lastMessage: `Based on your family situation and income, I recommend a 20-year term life insurance policy for $500,000. This provides adequate coverage at an affordable premium.`,
      messageCount: 20,
      duration: '35m',
      confidenceRating: 87,
      hasCalculations: true,
      hasRecommendations: true,
      hasCharts: false,
      hasDocuments: true,
      isFavorite: false,
      summary: `Life insurance needs analysis considering family obligations, debt coverage, and income replacement. We compared different policy types and determined appropriate coverage amounts and terms.`
    },
    {
      id: 6,
      date: new Date('2025-01-03T15:30:00'),
      lastMessageTime: new Date('2025-01-03T16:10:00'),
      topics: ['credit', 'credit score'],
      keyPoints: [
        'Reviewed credit report and score factors',
        'Identified strategies to improve credit utilization',
        'Discussed impact of credit inquiries'
      ],
      lastMessage: `Your credit utilization is currently at 35%. Try to pay down your balances to below 30% of your credit limits. This single change could increase your score by 20-30 points.`,
      messageCount: 16,
      duration: '40m',
      confidenceRating: 83,
      hasCalculations: false,
      hasRecommendations: true,
      hasCharts: true,
      hasDocuments: false,
      isFavorite: true,
      summary: `Credit score improvement consultation focusing on utilization ratios, payment history, and credit mix optimization. We created an action plan to improve your credit score over the next 6 months.`
    }
  ];

  // Simulate loading conversations
  useEffect(() => {
    const loadConversations = async () => {
      setIsLoading(true);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setConversations(mockConversations);
      setFilteredConversations(mockConversations);
      setIsLoading(false);
    };

    loadConversations();
  }, []);

  // Filter conversations based on search and filters
  useEffect(() => {
    let filtered = [...conversations];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(conversation =>
        conversation?.topics?.some(topic => 
          topic?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        ) ||
        conversation?.keyPoints?.some(point =>
          point?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        ) ||
        conversation?.lastMessage?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        conversation?.summary?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply topic filters
    if (activeFilters?.length > 0) {
      filtered = filtered?.filter(conversation =>
        activeFilters?.some(filter =>
          conversation?.topics?.includes(filter)
        )
      );
    }

    // Apply date range filter
    if (dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (dateRange) {
        case 'today':
          filterDate?.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate?.setDate(now?.getDate() - 7);
          break;
        case 'month':
          filterDate?.setMonth(now?.getMonth() - 1);
          break;
        case 'quarter':
          filterDate?.setMonth(now?.getMonth() - 3);
          break;
        case 'year':
          filterDate?.setFullYear(now?.getFullYear() - 1);
          break;
        default:
          break;
      }
      
      if (dateRange !== 'all') {
        filtered = filtered?.filter(conversation =>
          new Date(conversation.date) >= filterDate
        );
      }
    }

    setFilteredConversations(filtered);
  }, [conversations, searchQuery, activeFilters, dateRange]);

  const handleConversationClick = (conversation) => {
    setSelectedConversation(conversation);
  };

  const handleFavorite = (conversationId) => {
    setConversations(prev =>
      prev?.map(conv =>
        conv?.id === conversationId
          ? { ...conv, isFavorite: !conv?.isFavorite }
          : conv
      )
    );
  };

  const handleExport = (conversationId) => {
    const conversation = conversations?.find(conv => conv?.id === conversationId);
    if (conversation) {
      // Simulate PDF export
      const exportData = {
        title: `FinanceBot Conversation - ${new Date(conversation.date)?.toLocaleDateString()}`,
        topics: conversation?.topics,
        keyPoints: conversation?.keyPoints,
        summary: conversation?.summary,
        messageCount: conversation?.messageCount,
        duration: conversation?.duration,
        confidenceRating: conversation?.confidenceRating
      };
      
      console.log('Exporting conversation:', exportData);
      // In a real app, this would generate and download a PDF
      alert('Conversation exported successfully!');
    }
  };

  const handleDelete = (conversationId) => {
    if (window.confirm('Are you sure you want to delete this conversation? This action cannot be undone.')) {
      setConversations(prev => prev?.filter(conv => conv?.id !== conversationId));
      if (selectedConversation && selectedConversation?.id === conversationId) {
        setSelectedConversation(null);
      }
    }
  };

  const handleResume = (conversationId) => {
    navigate('/main-chat-interface', { 
      state: { resumeConversationId: conversationId } 
    });
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setActiveFilters([]);
    setDateRange('all');
  };

  const hasActiveFilters = searchQuery || activeFilters?.length > 0 || dateRange !== 'all';

  const loadMoreConversations = () => {
    // Simulate loading more conversations
    setPage(prev => prev + 1);
    // In a real app, this would fetch more data
    setHasMore(false); // For demo purposes
  };

  return (
    <NavigationShell user={mockUser}>
      <div className="h-full bg-background">
        <div className="flex h-full">
          {/* Main Content - Conversation List */}
          <div className="flex-1 lg:max-w-2xl flex flex-col">
            {/* Search and Filters */}
            <SearchAndFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeFilters={activeFilters}
              onFilterChange={setActiveFilters}
              onDateRangeChange={setDateRange}
              dateRange={dateRange}
            />

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="p-4">
                  <LoadingSkeleton count={6} />
                </div>
              ) : filteredConversations?.length === 0 ? (
                <EmptyState 
                  hasFilters={hasActiveFilters}
                  onClearFilters={clearAllFilters}
                />
              ) : (
                <div className="p-4 space-y-4">
                  {/* Results Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-foreground">
                        {filteredConversations?.length} conversation{filteredConversations?.length !== 1 ? 's' : ''}
                      </span>
                      {hasActiveFilters && (
                        <span className="text-xs text-muted-foreground">
                          (filtered)
                        </span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate('/main-chat-interface')}
                      iconName="Plus"
                      iconPosition="left"
                      iconSize={14}
                    >
                      New Chat
                    </Button>
                  </div>

                  {/* Conversation Cards */}
                  {filteredConversations?.map((conversation) => (
                    <ConversationCard
                      key={conversation?.id}
                      conversation={conversation}
                      onClick={() => handleConversationClick(conversation)}
                      onFavorite={handleFavorite}
                      onExport={handleExport}
                      onDelete={handleDelete}
                      isSelected={selectedConversation?.id === conversation?.id}
                    />
                  ))}

                  {/* Load More Button */}
                  {hasMore && !isLoading && (
                    <div className="flex justify-center pt-4">
                      <Button
                        variant="outline"
                        onClick={loadMoreConversations}
                        iconName="ChevronDown"
                        iconPosition="right"
                        iconSize={16}
                      >
                        Load More Conversations
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Preview Panel */}
          <div className="hidden lg:block flex-1">
            <ConversationPreview
              conversation={selectedConversation}
              onClose={() => setSelectedConversation(null)}
              onResume={handleResume}
            />
          </div>
        </div>

        {/* Mobile Conversation Preview Modal */}
        {selectedConversation && (
          <div className="lg:hidden fixed inset-0 z-50 bg-background">
            <ConversationPreview
              conversation={selectedConversation}
              onClose={() => setSelectedConversation(null)}
              onResume={handleResume}
            />
          </div>
        )}
      </div>
    </NavigationShell>
  );
};

export default ConversationHistory;