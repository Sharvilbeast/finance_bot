import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NavigationShell from '../../components/ui/NavigationShell';
import ConversationThread from './components/ConversationThread';
import ChatInput from './components/ChatInput';
import QuickReplyChips from './components/QuickReplyChips';
import SidebarPanel from './components/SidebarPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Animated Background Component
const FuturisticBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated Grid */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 })?.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * window.innerHeight],
              opacity: [0, 0.6, 0] 
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5 
            }}
          />
        ))}
      </div>
      {/* Scanning Lines */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"
          animate={{ 
            y: ['-100vh', '100vh'] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />
      </div>
      {/* Pulsing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-secondary/10 rounded-full blur-xl animate-pulse delay-1000" />
    </div>
  );
};

const MainChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const [user] = useState({
    id: 1,
    name: 'Sharvil Patil',
    email: 'sharvil.patil@email.com'
  });

  // Mock conversation data with futuristic styling
  const mockMessages = [
    {
      id: 1,
      sender: 'bot',
      content: `🤖 **FINANCIAL AI SYSTEM ONLINE** 🤖\n\nGreetings, Human. I am FinanceBot v2.0 - your advanced AI financial companion.\n\n⚡ **CORE MODULES ACTIVE:**\n• Quantum Budget Analysis\n• Neural Investment Strategies  \n• Predictive Loan Calculations\n• Advanced Tax Optimization\n• Retirement Matrix Planning\n\nInitiate your financial query to begin neural processing...`,
      timestamp: new Date(Date.now() - 300000),
      confidence: 0.98,
      relatedTopics: ['AI Budgeting', 'Quantum Finance', 'Neural Networks']
    }
  ];

  useEffect(() => {
    // Initialize with welcome message
    setMessages(mockMessages);
  }, []);

  const handleSendMessage = async (messageText, category = null) => {
    // Add user message with animation
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: messageText,
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages(prev => [...prev, userMessage]);
    setShowQuickReplies(false);
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(messageText, category);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
      setShowQuickReplies(true);
    }, 2500);
  };

  const generateBotResponse = (userMessage, category) => {
    const responses = {
      budgeting: {
        content: `🧠 **NEURAL BUDGET ANALYSIS COMPLETE** 🧠\n\n⚡ **QUANTUM BUDGET ALGORITHM:**\n• 50% Neural Essentials (shelter, energy, sustenance)\n• 30% Conscious Desires (entertainment matrix, social protocols)\n• 20% Future Investment (wealth accumulation protocols)\n\n🔮 **PROJECTION FOR $5,000 MONTHLY INPUT:**\n• Essential Systems: $2,500\n• Pleasure Protocols: $1,500  \n• Wealth Matrix: $1,000\n\nInitiating personalized budget construction sequence...`,
        calculator: {
          title: 'Quantum Budget Processor',
          result: '$1,000/month → Future Wealth'
        },
        confidence: 0.96,
        relatedTopics: ['Emergency Protocol', 'Debt Elimination', 'Savings Matrix']
      },
      investing: {
        content: `🚀 **INVESTMENT NEURAL NETWORK ACTIVATED** 🚀\n\n⚡ **OPTIMAL PORTFOLIO ALGORITHM:**\n• 60% Market Dominance (Index Fund Matrix)\n• 30% Stability Protocol (Bond Networks)\n• 10% Innovation Sector (Emerging Tech Assets)\n\n📊 **PREDICTIVE ANALYTICS:**\nModerate risk configuration projects 7-9% annual returns over 10+ cycles.\n\nDefining your risk tolerance parameters...`,
        chart: {
          title: 'Portfolio Neural Map',
          data: [
            { label: 'Market Dominance', value: '60%' },
            { label: 'Stability Net', value: '30%' },
            { label: 'Innovation Core', value: '10%' }
          ]
        },
        confidence: 0.94,
        relatedTopics: ['AI Index Funds', 'Risk Matrix', 'Compound Protocol']
      },
      loans: {
        content: `🏦 **LOAN CALCULATION MATRIX PROCESSING** 🏦\n\n⚡ **MORTGAGE ANALYSIS COMPLETE:**\nInput: $300,000 @ 6.5% APR / 30-year cycle\n\n🔢 **PAYMENT BREAKDOWN:**\n• Core Payment: $1,896\n• Tax Protocol: $400\n• Insurance Shield: $150\n• **Total Monthly Output: $2,446**\n\nRunning optimization algorithms for your specific parameters...`,
        calculator: {
          title: 'Loan Quantum Calculator',
          result: '$1,896/month (P&I)'
        },
        confidence: 0.98,
        relatedTopics: ['Pre-approval Matrix', 'Refinance Protocol', 'PMI Removal']
      },
      default: {
        content: `🤖 **AWAITING FINANCIAL DIRECTIVE** 🤖\n\nI am equipped with advanced financial algorithms:\n\n⚡ **Budget Neural Networks** - Expense optimization & tracking\n⚡ **Investment AI** - Portfolio strategies & market analysis\n⚡ **Loan Processors** - Payment calculations & comparisons\n⚡ **Tax Optimization** - Deduction strategies & planning\n⚡ **Retirement Matrix** - 401(k), IRA, pension protocols\n⚡ **Insurance Analytics** - Coverage analysis & recommendations\n\nSelect your preferred financial module for processing...`,
        confidence: 0.92,
        relatedTopics: ['Financial Scan', 'Goal Matrix', 'Risk Assessment']
      }
    };

    const response = responses?.[category] || responses?.default;
    
    return {
      id: Date.now() + 1,
      sender: 'bot',
      content: response?.content,
      timestamp: new Date(),
      confidence: response?.confidence,
      calculator: response?.calculator,
      chart: response?.chart,
      relatedTopics: response?.relatedTopics
    };
  };

  const handleQuickReply = (text, category) => {
    handleSendMessage(text, category);
  };

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  return (
    <NavigationShell user={user}>
      <div className="flex h-full bg-gradient-cyber relative overflow-hidden">
        {/* Futuristic Background */}
        <FuturisticBackground />

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col relative z-10">
          {/* Desktop Header with Futuristic Design */}
          <motion.div 
            className="hidden lg:flex items-center justify-between p-4 glass border-b border-border/50"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-3">
              <motion.div 
                className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center shadow-neon pulse-neon"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Icon name="Bot" size={24} className="text-background" />
              </motion.div>
              <div>
                <h1 className="text-lg font-futuristic font-bold text-glow text-primary">
                  FinanceBot v2.0
                </h1>
                <p className="text-sm text-muted-foreground">
                  Neural Financial Assistant • AI-Powered
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMessages(mockMessages)}
                className="glass hover-glow transition-glow border-primary/30"
              >
                <Icon name="RotateCcw" size={16} className="mr-2" />
                Reset Neural Network
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="hover-lift transition-smooth"
              >
                <Icon name="PanelRight" size={20} />
              </Button>
            </div>
          </motion.div>

          {/* Conversation Thread */}
          <ConversationThread 
            messages={messages} 
            isLoading={isTyping}
          />

          {/* Quick Reply Chips */}
          <QuickReplyChips 
            onQuickReply={handleQuickReply}
            isVisible={showQuickReplies && messages?.length <= 2}
          />

          {/* Chat Input */}
          <ChatInput 
            onSendMessage={handleSendMessage}
            isTyping={isTyping}
            disabled={isTyping}
          />
        </div>

        {/* Desktop Sidebar Panel */}
        <SidebarPanel 
          isVisible={showSidebar}
          onClose={() => setShowSidebar(false)}
        />

        {/* Sidebar Overlay for Mobile */}
        {showSidebar && (
          <motion.div
            className="lg:hidden fixed inset-0 z-20 bg-background/80 backdrop-blur-sm"
            onClick={() => setShowSidebar(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </div>
    </NavigationShell>
  );
};

export default MainChatInterface;