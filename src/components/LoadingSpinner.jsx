import React, { useState, useEffect } from 'react';
import { Sparkles, Home } from 'lucide-react';

const MESSAGES = [
  "Analyzing your natural language search...",
  "Extracting filters (BHK, location, budget)...",
  "Scanning Gurgaon real-estate database...",
  "Evaluating property amenities and preferences...",
  "Ranking matching properties by relevance score..."
];

export const LoadingSpinner = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="relative mb-6">
        {/* Outer glowing pulsing circle */}
        <div className="absolute inset-0 rounded-full bg-brand-secondary/20 blur-xl animate-pulse"></div>
        
        {/* Spinning border container */}
        <div className="relative flex items-center justify-center w-24 h-24 rounded-full border-4 border-slate-100 border-t-brand-primary animate-spin">
        </div>

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Home className="w-8 h-8 text-brand-primary animate-bounce" />
        </div>

        {/* Floating star sparks */}
        <div className="absolute -top-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-500 shadow-md">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        </div>
      </div>

      <h3 className="text-xl font-semibold text-slate-800 font-display">PropSense AI is Thinking</h3>
      <p className="mt-2 text-sm text-slate-500 max-w-xs h-6 animate-pulse">
        {MESSAGES[messageIndex]}
      </p>
    </div>
  );
};

export default LoadingSpinner;
