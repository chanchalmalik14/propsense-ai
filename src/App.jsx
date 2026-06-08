import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import { Settings, Sparkles, Key, HelpCircle, Shield, Check } from 'lucide-react';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('openrouter/free');
  const [showSettings, setShowSettings] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load configuration on mount
  useEffect(() => {
    const storedKey = localStorage.getItem('openrouter_api_key') || '';
    const storedModel = localStorage.getItem('openrouter_model') || 'openrouter/free';
    setApiKey(storedKey);
    setSelectedModel(storedModel);

    // If key is empty and env key exists, notify
    if (!storedKey && import.meta.env.VITE_OPENROUTER_API_KEY) {
      console.log('Using API key loaded from environment variables.');
    }
  }, []);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    localStorage.setItem('openrouter_api_key', apiKey.trim());
    localStorage.setItem('openrouter_model', selectedModel);
    
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setShowSettings(false);
    }, 1200);
  };

  const isConfigured = apiKey.trim().length > 0 || !!import.meta.env.VITE_OPENROUTER_API_KEY;

  return (
    <div className="min-h-screen bg-bg-base flex flex-col font-sans">
      {/* Header Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-2.5">
            <div className="bg-brand-primary p-2 rounded-xl text-white shadow-md shadow-brand-primary/10">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 font-display">
                PropSense<span className="text-brand-secondary">AI</span>
              </span>
            </div>
          </div>

          {/* Navigation Actions */}
          <div className="flex items-center gap-3">
            {/* Status indicator */}
            <div className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
              <div className={`w-2 h-2 rounded-full ${isConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`}></div>
              <span className="text-slate-500">
                {isConfigured ? 'API Connected' : 'Key Required'}
              </span>
            </div>

            {/* Settings Button */}
            <button
              id="app-settings-btn"
              type="button"
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-xl border transition cursor-pointer relative ${
                showSettings 
                  ? 'bg-brand-primary text-white border-brand-primary' 
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-xs'
              }`}
              title="Configure API Settings"
            >
              <Settings className="w-5 h-5" />
              {!isConfigured && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Settings Slide-down Panel */}
        {showSettings && (
          <div className="border-t border-slate-200 bg-slate-50/98 backdrop-blur-xs animate-fade-in-up py-6 px-4 border-b">
            <div className="max-w-xl mx-auto bg-white border border-slate-200 p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-base mb-4">
                <Settings className="w-4 h-4 text-brand-primary" />
                OpenRouter AI Configuration
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4">
                {/* API Key */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                    <span>OpenRouter API Key</span>
                    {!isConfigured && <span className="text-rose-500 normal-case font-semibold">Required for AI features</span>}
                  </label>
                  <div className="relative flex items-center">
                    <Key className="w-4 h-4 text-slate-400 absolute left-3" />
                    <input
                      type="password"
                      placeholder="sk-or-v1-..."
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    API keys are stored securely on your local device. We also support falling back to the <code>VITE_OPENROUTER_API_KEY</code> environment variable if present.
                  </p>
                </div>

                {/* Model Selector */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">AI Model Selection</label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-slate-700 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  >
                    <option value="openrouter/free">openrouter/free (Recommended - Auto selects active free model)</option>
                    <option value="google/gemma-3-27b-it:free">google/gemma-3-27b-it:free</option>
                    <option value="meta-llama/llama-3-8b-instruct:free">meta-llama/llama-3-8b-instruct:free</option>
                    <option value="qwen/qwen-2.5-72b-instruct:free">qwen/qwen-2.5-72b-instruct:free</option>
                  </select>
                </div>

                {/* Info Note */}
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex gap-2 items-start text-xs text-slate-500 leading-normal">
                  <Shield className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span>
                    Get a free API key at <a href="https://openrouter.ai/" target="_blank" rel="noreferrer" className="text-brand-primary font-bold underline">openrouter.ai</a> to enable search filters parsing and AI explanations.
                  </span>
                </div>

                {/* Save Buttons */}
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSettings(false)}
                    className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer shadow-xs"
                  >
                    {saveSuccess ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Saved!
                      </>
                    ) : (
                      'Save Settings'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Main Layout Area */}
      <div className="flex-grow">
        <Home />
      </div>

      {/* Footer Area */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 text-center text-slate-400">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex justify-center items-center gap-2">
            <div className="bg-brand-primary/20 p-1.5 rounded-lg text-brand-secondary">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <span className="text-white font-extrabold tracking-tight font-display">
              PropSense<span className="text-brand-secondary">AI</span>
            </span>
          </div>

          <p className="text-xs max-w-md mx-auto leading-relaxed font-light text-slate-500">
            Intelligent natural-language real estate discovery assistant. Designed for the 360 Ghar Software Developer Intern Assignment.
          </p>

          <div className="pt-4 flex items-center justify-center gap-4 text-xs font-semibold">
            <a 
              href="https://github.com" 
              target="_blank" 
              className="flex items-center gap-1 hover:text-brand-secondary transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg> GitHub Project
            </a>
            <span className="text-slate-800">|</span>
            <span className="text-slate-500">Developer: Chanc</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
