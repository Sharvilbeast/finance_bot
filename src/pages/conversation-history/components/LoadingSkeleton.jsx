import React from 'react';

const LoadingSkeleton = ({ count = 6 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count })?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-4 animate-pulse">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="h-4 w-16 bg-muted rounded"></div>
              <div className="h-4 w-4 bg-muted rounded-full"></div>
            </div>
            <div className="flex space-x-1">
              <div className="h-8 w-8 bg-muted rounded"></div>
              <div className="h-8 w-8 bg-muted rounded"></div>
              <div className="h-8 w-8 bg-muted rounded"></div>
            </div>
          </div>

          {/* Topic Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            <div className="h-6 w-16 bg-muted rounded-full"></div>
            <div className="h-6 w-20 bg-muted rounded-full"></div>
            <div className="h-6 w-14 bg-muted rounded-full"></div>
          </div>

          {/* Key Points */}
          <div className="mb-3">
            <div className="h-4 w-20 bg-muted rounded mb-2"></div>
            <div className="space-y-1">
              <div className="flex items-start space-x-2">
                <div className="h-3 w-3 bg-muted rounded mt-0.5"></div>
                <div className="h-3 w-full bg-muted rounded"></div>
              </div>
              <div className="flex items-start space-x-2">
                <div className="h-3 w-3 bg-muted rounded mt-0.5"></div>
                <div className="h-3 w-3/4 bg-muted rounded"></div>
              </div>
            </div>
          </div>

          {/* Last Message */}
          <div className="mb-3">
            <div className="h-3 w-full bg-muted rounded mb-1"></div>
            <div className="h-3 w-2/3 bg-muted rounded"></div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <div className="h-3 w-3 bg-muted rounded"></div>
                <div className="h-3 w-4 bg-muted rounded"></div>
              </div>
              <div className="flex items-center space-x-1">
                <div className="h-3 w-3 bg-muted rounded"></div>
                <div className="h-3 w-16 bg-muted rounded"></div>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <div className="h-3 w-3 bg-muted rounded"></div>
              <div className="h-3 w-8 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;