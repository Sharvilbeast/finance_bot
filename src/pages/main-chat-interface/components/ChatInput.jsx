import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatInput = ({ onSendMessage, isTyping = false, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const placeholders = [
    "Neural query: Budget optimization protocols...",
    "Calculate investment matrix for $10,000...",
    "Mortgage payment analysis required...",
    "Retirement planning algorithms needed...",
    "Financial advisory system: savings analysis..."
  ];

  const [currentPlaceholder] = useState(
    placeholders?.[Math.floor(Math.random() * placeholders?.length)]
  );

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e) => {
    setMessage(e?.target?.value);
    
    // Auto-resize textarea
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef?.current?.scrollHeight, 120)}px`;
    }
  };

  const handleFileUpload = () => {
    fileInputRef?.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      // Handle file upload logic here
      console.log('File uploaded to neural network:', file?.name);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Handle voice recording logic here
  };

  return (
    <div className="sticky bottom-0 glass border-t border-primary/20 backdrop-blur-xl">
      {/* Enhanced Typing Indicator */}
      {isTyping && (
        <motion.div 
          className="px-4 py-3 text-sm border-b border-primary/10"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="flex items-center space-x-3">
            <motion.div
              className="w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Icon name="Bot" size={12} className="text-background" />
            </motion.div>
            <div className="flex space-x-1">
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
            <span className="text-primary font-mono text-xs">Neural processing active...</span>
          </div>
        </motion.div>
      )}
      {/* Enhanced Input Area */}
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex items-end space-x-3">
          {/* Enhanced Attachment Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleFileUpload}
              disabled={disabled}
              className="flex-shrink-0 glass hover-glow transition-glow border border-primary/20 hover:border-primary/40"
            >
              <Icon name="Paperclip" size={18} className="text-primary" />
            </Button>
          </motion.div>

          {/* Enhanced Text Input */}
          <div className="flex-1 relative">
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <textarea
                ref={textareaRef}
                value={message}
                onChange={handleTextareaChange}
                onKeyPress={handleKeyPress}
                placeholder={currentPlaceholder}
                disabled={disabled}
                className="w-full min-h-[48px] max-h-[120px] px-4 py-3 pr-12 glass-strong border border-primary/30 rounded-2xl text-sm text-foreground placeholder-primary/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/60 transition-glow font-mono backdrop-blur-md"
                rows={1}
                style={{
                  background: 'rgba(30, 27, 75, 0.3)',
                }}
              />
              
              {/* Scanning line effect */}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
                animate={{ 
                  x: ['-100%', '100%'],
                  opacity: message ? [0, 1, 0] : 0
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Enhanced Voice Recording Button */}
              <motion.div
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={toggleRecording}
                  disabled={disabled}
                  className={`transition-glow ${
                    isRecording 
                      ? 'text-error hover:text-error border-error/30 shadow-neon-red' 
                      : 'text-primary/70 hover:text-primary border-primary/20'
                  }`}
                >
                  <motion.div
                    animate={isRecording ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Icon name={isRecording ? "MicOff" : "Mic"} size={16} />
                  </motion.div>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Enhanced Send Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={message?.trim() ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <Button
              type="submit"
              variant="default"
              size="icon"
              disabled={!message?.trim() || disabled}
              className="flex-shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 shadow-neon hover:shadow-neon-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <motion.div
                animate={message?.trim() ? { rotate: [0, 15, 0] } : {}}
                transition={{ duration: 0.3 }}
              >
                <Icon name="Send" size={18} className="text-background" />
              </motion.div>
            </Button>
          </motion.div>
        </div>

        {/* Character count indicator */}
        <motion.div
          className="mt-2 text-xs text-primary/60 font-mono text-right"
          initial={{ opacity: 0 }}
          animate={{ opacity: message?.length > 0 ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          Neural input: {message?.length}/1000
        </motion.div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.jpg,.jpeg,.png"
          className="hidden"
        />
      </form>
    </div>
  );
};

export default ChatInput;