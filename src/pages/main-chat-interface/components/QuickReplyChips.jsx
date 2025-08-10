import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const QuickReplyChips = ({ onQuickReply, isVisible = true }) => {
  const quickReplies = [
    {
      text: "Budget Analysis Protocol",
      category: "budgeting",
      icon: "PieChart",
      gradient: "from-primary to-cyan-400"
    },
    {
      text: "Investment Matrix Scan", 
      category: "investing",
      icon: "TrendingUp",
      gradient: "from-secondary to-purple-400"
    },
    {
      text: "Loan Calculation Engine",
      category: "loans",
      icon: "Calculator",
      gradient: "from-accent to-orange-400"
    },
    {
      text: "Retirement Planning AI",
      category: "retirement",
      icon: "Target",
      gradient: "from-success to-green-400"
    }
  ];

  if (!isVisible) return null;

  return (
    <motion.div 
      className="px-4 py-3 border-t border-primary/10 glass backdrop-blur-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="mb-2 text-xs text-primary/70 font-mono text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        ▶ NEURAL QUICKSTART PROTOCOLS ◀
      </motion.div>
      <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
        {quickReplies?.map((reply, index) => (
          <motion.button
            key={index}
            onClick={() => onQuickReply?.(reply?.text, reply?.category)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium
              glass-strong border border-primary/20 hover:border-primary/40
              bg-gradient-to-r ${reply?.gradient} bg-opacity-10
              hover-glow transition-all duration-300 font-mono
              hover:scale-105 active:scale-95
            `}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              delay: 0.3 + index * 0.1,
              type: "spring",
              stiffness: 300,
              damping: 20
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Icon 
                name={reply?.icon} 
                size={10} 
                className="text-background" 
              />
            </motion.div>
            <span className="text-foreground text-xs">
              {reply?.text}
            </span>
            <motion.div
              className="w-1 h-1 bg-primary rounded-full"
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                delay: index * 0.2
              }}
            />
          </motion.button>
        ))}
      </div>
      {/* Neural network visualization */}
      <motion.div 
        className="mt-3 flex justify-center space-x-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {Array.from({ length: 5 })?.map((_, i) => (
          <motion.div
            key={i}
            className="w-1 h-1 bg-primary/40 rounded-full"
            animate={{ 
              scale: [1, 2, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default QuickReplyChips;