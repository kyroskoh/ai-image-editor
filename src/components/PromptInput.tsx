'use client';

import React, { useState } from 'react';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isProcessing?: boolean;
  disabled?: boolean;
}

export default function PromptInput({ onSubmit, isProcessing = false, disabled = false }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isProcessing && !disabled) {
      onSubmit(prompt.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Describe how you want to edit the image:
          </label>
          <div className="relative">
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., Make the sky more blue, add a sunset, remove the background, make it more artistic..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-colors"
              rows={3}
              disabled={disabled || isProcessing}
            />
            <div className="absolute bottom-2 right-2 text-xs text-gray-400">
              Press Enter to submit, Shift+Enter for new line
            </div>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={!prompt.trim() || isProcessing || disabled}
          className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            !prompt.trim() || isProcessing || disabled
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center space-x-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Processing...</span>
            </div>
          ) : (
            'Edit Image with AI'
          )}
        </button>
      </form>
      
      {disabled && (
        <p className="text-sm text-gray-500 text-center mt-2">
          Please upload an image first to start editing
        </p>
      )}
      
      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <h3 className="text-sm font-medium text-blue-900 mb-2">Tips for better results:</h3>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• Be specific about what you want to change</li>
          <li>• Mention colors, styles, or objects clearly</li>
          <li>• Use descriptive language (e.g., "vibrant", "soft", "dramatic")</li>
          <li>• Try multiple prompts for different effects</li>
        </ul>
      </div>
    </div>
  );
}