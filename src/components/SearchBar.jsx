import React, { useState } from 'react';
import { Search, Sparkles, RotateCcw, X, Check, MapPin, DollarSign, List, Heart } from 'lucide-react';

const SUGGESTIONS = [
  "2BHK in Sector 50 under 80 lakhs with good sunlight and near a school",
  "Luxury 4BHK in Sector 65 with pool and gym",
  "Affordable 1BHK under 40 lakhs near school",
  "3BHK in Sector 54 with parking and good sunlight"
];

export const SearchBar = ({ onSearch, onClear, currentFilters, rawQuery, loading, history }) => {
  const [input, setInput] = useState(rawQuery || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    onSearch(suggestion);
  };

  const handleClear = () => {
    setInput('');
    onClear();
  };

  const formatPrice = (price) => {
    if (!price) return '';
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(price / 100000).toFixed(0)} Lakhs`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Search Input Box */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-brand-primary/20 transition-all duration-300">
          <div className="pl-5 text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          
          <input
            id="nlp-search-input"
            type="text"
            className="w-full py-4 px-3 text-slate-700 bg-transparent text-base md:text-lg focus:outline-none placeholder-slate-400 font-sans"
            placeholder="Describe your dream home... (e.g. 2BHK in Sector 50 under 80L near school)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />

          <div className="flex items-center gap-2 pr-3">
            {input && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
                title="Clear Search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            
            <button
              id="nlp-search-submit"
              type="submit"
              className="flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-2.5 rounded-xl font-medium transition duration-200 shadow-sm disabled:opacity-50"
              disabled={loading || !input.trim()}
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Search Properties</span>
            </button>
          </div>
        </div>
      </form>

      {/* Suggestion Chips */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Try these queries</div>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((suggestion, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSuggestionClick(suggestion)}
              className="text-xs md:text-sm bg-white hover:bg-brand-primary hover:text-white border border-slate-200 text-slate-600 px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:border-brand-primary"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Search History */}
      {history && history.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-slate-400 overflow-x-auto py-1">
          <RotateCcw className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="font-semibold uppercase tracking-wider flex-shrink-0">Recent:</span>
          <div className="flex gap-2">
            {history.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSuggestionClick(q)}
                className="hover:text-brand-primary transition truncate max-w-[200px]"
              >
                "{q}"
              </button>
            ))}
          </div>
        </div>
      )}

      {/* AI Extraction Analysis */}
      {currentFilters && (
        <div className="bg-gradient-to-r from-teal-50/80 to-emerald-50/80 border border-brand-secondary/20 p-5 rounded-2xl animate-fade-in-up shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b border-brand-secondary/10 pb-2">
            <div className="flex items-center gap-2">
              <div className="bg-brand-secondary/20 p-1.5 rounded-lg text-brand-primary">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="font-semibold text-slate-800 text-sm md:text-base">AI Query Understanding Analysis</h4>
            </div>
            <span className="text-[10px] md:text-xs font-semibold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full">
              Powered by Gemma-3
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {/* BHK Filter */}
            <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Property Type</span>
              <span className="text-sm font-semibold text-slate-700 mt-1 block">
                {currentFilters.bhk ? (
                  <span className="flex items-center gap-1 text-teal-700">
                    <Check className="w-3.5 h-3.5" /> {currentFilters.bhk}
                  </span>
                ) : (
                  <span className="text-slate-400 italic">Any BHK</span>
                )}
              </span>
            </div>

            {/* Location Filter */}
            <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Desired Sector</span>
              <span className="text-sm font-semibold text-slate-700 mt-1 block">
                {currentFilters.location ? (
                  <span className="flex items-center gap-1 text-teal-700 truncate" title={currentFilters.location}>
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" /> {currentFilters.location}
                  </span>
                ) : (
                  <span className="text-slate-400 italic">Any Location</span>
                )}
              </span>
            </div>

            {/* Budget Filter */}
            <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Max Budget</span>
              <span className="text-sm font-semibold text-slate-700 mt-1 block">
                {currentFilters.price_limit ? (
                  <span className="flex items-center gap-1 text-teal-700">
                    <DollarSign className="w-3.5 h-3.5" /> {formatPrice(currentFilters.price_limit)}
                  </span>
                ) : (
                  <span className="text-slate-400 italic">No Limit</span>
                )}
              </span>
            </div>

            {/* Amenities Filter */}
            <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between col-span-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Amenities Wanted</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {currentFilters.amenities && currentFilters.amenities.length > 0 ? (
                  currentFilters.amenities.map((a, i) => (
                    <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-sm">
                      {a}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-400 text-xs italic">None requested</span>
                )}
              </div>
            </div>

            {/* Preferences Filter */}
            <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between col-span-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Preferences</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {currentFilters.preferences && currentFilters.preferences.length > 0 ? (
                  currentFilters.preferences.map((p, i) => (
                    <span key={i} className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-1.5 py-0.5 rounded-sm">
                      {p}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-400 text-xs italic">None requested</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
