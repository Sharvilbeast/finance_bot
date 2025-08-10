import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import MessageBubble from './MessageBubble';

const ConversationThread = ({ messages = [], isLoading = false }) => {
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleRefresh = () => {
    // Handle pull-to-refresh logic here
    console.log('Refreshing neural network...');
  };

  if (messages?.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <motion.div 
          className="text-center max-w-md"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div 
            className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 shadow-neon-lg"
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(6, 182, 212, 0.4)",
                "0 0 40px rgba(139, 92, 246, 0.4)",
                "0 0 20px rgba(6, 182, 212, 0.4)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.svg
              viewBox="0 0 24 24"
              className="w-10 h-10 text-background"
              fill="currentColor"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </motion.svg>
          </motion.div>
          <h3 className="text-xl font-futuristic font-bold text-glow text-primary mb-3">
            Neural Network Ready
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Advanced AI financial protocols are <span className="text-primary font-semibold">ONLINE</span>.
            Initialize communication to begin neural processing of your financial queries.
          </p>
          <motion.div
            className="mt-4 flex justify-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {[0, 1, 2]?.map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="flex-1 overflow-y-auto px-4 py-6 space-y-1 matrix-bg"
      style={{ scrollBehavior: 'smooth' }}
    >
      {/* Neural sync indicator */}
      <motion.div 
        className="text-center py-2 text-xs text-primary/70 font-mono scan-line"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        ▼ NEURAL SYNC ACTIVE - Pull to refresh network ▼
      </motion.div>
      {/* Messages with stagger animation */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
      >
        {messages?.map((message, index) => (
          <motion.div
            key={message?.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.4 }}
          >
            <MessageBubble
              message={message}
              isUser={message?.sender === 'user'}
            />
          </motion.div>
        ))}
      </motion.div>
      {/* Enhanced Loading indicator */}
      {isLoading && (
        <motion.div 
          className="flex justify-start mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="max-w-[85%] sm:max-w-[70%]">
            <div className="flex items-center mb-2">
              <motion.div 
                className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mr-2 shadow-neon"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-background"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
              </motion.div>
              <span className="text-sm font-futuristic font-semibold text-primary">AI Processing...</span>
            </div>
            <div className="glass-strong rounded-2xl rounded-bl-md px-4 py-3 border border-primary/20">
              <div className="flex space-x-2">
                {[0, 1, 2]?.map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-primary rounded-full"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.4, 1, 0.4]
                    }}
                    transition={{ 
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  />
                ))}
              </div>
              <motion.div
                className="text-xs text-primary/70 font-mono mt-2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Neural networks analyzing...
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
      {/* Scroll anchor */}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ConversationThread;