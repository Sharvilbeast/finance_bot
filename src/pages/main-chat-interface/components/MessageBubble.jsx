import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MessageBubble = ({ message, isUser = false }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'text-success';
    if (confidence >= 0.8) return 'text-primary';
    if (confidence >= 0.6) return 'text-warning';
    return 'text-error';
  };

  const getConfidenceLabel = (confidence) => {
    if (confidence >= 0.95) return 'NEURAL CERTAINTY';
    if (confidence >= 0.9) return 'HIGH CONFIDENCE';
    if (confidence >= 0.8) return 'CONFIDENT';
    if (confidence >= 0.6) return 'PROCESSING';
    return 'ANALYZING';
  };

  return (
    <motion.div 
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={`max-w-[85%] sm:max-w-[70%] ${isUser ? 'order-2' : 'order-1'}`}>
        {/* Enhanced Bot Avatar */}
        {!isUser && (
          <motion.div 
            className="flex items-center mb-2"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <motion.div 
              className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mr-2 shadow-neon"
              animate={{ 
                boxShadow: [
                  "0 0 10px rgba(6, 182, 212, 0.3)",
                  "0 0 15px rgba(139, 92, 246, 0.4)",
                  "0 0 10px rgba(6, 182, 212, 0.3)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Icon name="Bot" size={16} className="text-background" />
            </motion.div>
            <span className="text-sm font-futuristic font-semibold text-primary">
              FinanceBot v2.0
            </span>
            {message?.confidence && (
              <motion.div 
                className={`ml-2 text-xs font-mono px-2 py-1 rounded-full bg-opacity-20 ${getConfidenceColor(message?.confidence)} border`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                style={{
                  borderColor: `${message?.confidence >= 0.9 ? '#22c55e' : message?.confidence >= 0.8 ? '#06b6d4' : message?.confidence >= 0.6 ? '#f59e0b' : '#ef4444'}40`
                }}
              >
                {getConfidenceLabel(message?.confidence)} • {Math.round(message?.confidence * 100)}%
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Enhanced Message Content */}
        <motion.div
          className={`rounded-2xl px-4 py-3 relative overflow-hidden ${
            isUser
              ? 'bg-gradient-to-r from-primary to-secondary text-background rounded-br-md shadow-neon hover-lift'
              : 'glass-strong border border-primary/20 rounded-bl-md shadow-neon-purple'
          }`}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          {/* Scanning effect for bot messages */}
          {!isUser && (
            <motion.div
              className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          )}

          {/* Text Content with enhanced styling */}
          {message?.content && (
            <div className={`text-sm leading-relaxed ${
              isUser ? 'text-background font-medium' : 'text-foreground'
            }`}>
              {message?.content?.split('\n')?.map((line, index) => {
                // Enhanced formatting for bot messages
                if (!isUser) {
                  if (line?.includes('🤖') || line?.includes('⚡') || line?.includes('🚀') || line?.includes('🧠')) {
                    return (
                      <motion.div
                        key={index}
                        className="font-futuristic font-bold text-primary text-glow mb-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {line}
                      </motion.div>
                    );
                  }
                  if (line?.startsWith('•') || line?.startsWith('→')) {
                    return (
                      <motion.div
                        key={index}
                        className="ml-2 text-primary/90 font-mono text-xs"
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {line}
                      </motion.div>
                    );
                  }
                }
                return (
                  <React.Fragment key={index}>
                    {line}
                    {index < message?.content?.split('\n')?.length - 1 && <br />}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* Enhanced Embedded Calculator */}
          {message?.calculator && (
            <motion.div 
              className="mt-3 p-3 glass rounded-lg border border-primary/30"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-futuristic font-semibold text-primary">
                  {message?.calculator?.title}
                </span>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <Icon name="Calculator" size={16} className="text-primary" />
                </motion.div>
              </div>
              <motion.div 
                className="text-lg font-futuristic font-bold text-success text-glow"
                animate={{ 
                  textShadow: [
                    "0 0 10px #22c55e",
                    "0 0 20px #22c55e",
                    "0 0 10px #22c55e"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {message?.calculator?.result}
              </motion.div>
            </motion.div>
          )}

          {/* Enhanced Chart Data */}
          {message?.chart && (
            <motion.div 
              className="mt-3 p-3 glass rounded-lg border border-secondary/30"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-futuristic font-semibold text-secondary">
                  {message?.chart?.title}
                </span>
                <Icon name="TrendingUp" size={16} className="text-success" />
              </div>
              <div className="grid grid-cols-1 gap-2 text-sm">
                {message?.chart?.data?.map((item, index) => (
                  <motion.div 
                    key={index} 
                    className="flex justify-between items-center p-2 rounded glass-strong"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <span className="text-muted-foreground font-mono text-xs">{item?.label}:</span>
                    <span className="font-futuristic font-bold text-primary">{item?.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Enhanced Related Topics */}
          {message?.relatedTopics && (
            <motion.div 
              className="mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="text-xs text-primary/70 font-mono mb-2">▶ Neural Links:</div>
              <div className="flex flex-wrap gap-2">
                {message?.relatedTopics?.map((topic, index) => (
                  <motion.button
                    key={index}
                    className="px-2 py-1 text-xs glass rounded-full text-primary border border-primary/30 hover:border-primary/60 hover-glow transition-glow font-mono"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {topic}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Enhanced Timestamp and Status */}
        <motion.div 
          className={`flex items-center mt-1 text-xs text-muted-foreground font-mono ${
            isUser ? 'justify-end' : 'justify-start'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <span>{formatTime(message?.timestamp)}</span>
          {isUser && (
            <div className="ml-2 flex items-center">
              {message?.status === 'sent' && <Icon name="Check" size={12} className="text-primary" />}
              {message?.status === 'delivered' && <Icon name="CheckCheck" size={12} className="text-primary" />}
              {message?.status === 'read' && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Icon name="CheckCheck" size={12} className="text-success" />
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;