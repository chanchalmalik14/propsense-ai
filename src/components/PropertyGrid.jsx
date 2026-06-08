import React, { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard';
import { ArrowUpDown, HelpCircle, AlertCircle } from 'lucide-react';

export const PropertyGrid = ({ properties, onSelect, onToggleCompare, isComparing, isSearchActive }) => {
  const [sortBy, setSortBy] = useState('match'); // 'match', 'price_asc', 'price_desc', 'area_desc'
  const [sortedProperties, setSortedProperties] = useState([]);

  // Apply sorting whenever list or sortBy changes
  useEffect(() => {
    let list = [...properties];
    if (sortBy === 'match' && isSearchActive) {
      list.sort((a, b) => {
        if (b.matchDetail.score !== a.matchDetail.score) {
          return b.matchDetail.score - a.matchDetail.score;
        }
        return a.price - b.price;
      });
    } else if (sortBy === 'price_asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'area_desc') {
      list.sort((a, b) => b.area - a.area);
    }
    setSortedProperties(list);
  }, [properties, sortBy, isSearchActive]);

  // Reset sort to 'match' when a new search becomes active
  useEffect(() => {
    if (isSearchActive) {
      setSortBy('match');
    } else {
      setSortBy('price_asc');
    }
  }, [isSearchActive]);

  return (
    <div className="space-y-6">
      {/* Grid Headers and Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            {isSearchActive ? "Matching Properties" : "Featured Listings"}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {isSearchActive 
              ? `We found ${properties.length} matches sorted by AI relevance.` 
              : "Discover available premium homes in Gurgaon."}
          </p>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 self-stretch sm:self-auto bg-white border border-slate-200 px-3 py-2 rounded-xl shadow-xs">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs md:text-sm font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
          >
            {isSearchActive && <option value="match">AI Match Score</option>}
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="area_desc">Size: Large to Small</option>
          </select>
        </div>
      </div>

      {/* Grid Content */}
      {sortedProperties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {sortedProperties.map((property) => (
            <div key={property.id} className="animate-scale-in">
              <PropertyCard
                property={property}
                onSelect={onSelect}
                onToggleCompare={onToggleCompare}
                isComparing={isComparing}
                isSearchActive={isSearchActive}
              />
            </div>
          ))}
        </div>
      ) : (
        /* Empty / No Matches State */
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center max-w-xl mx-auto shadow-sm animate-fade-in-up">
          <div className="mx-auto w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-6">
            <AlertCircle className="w-8 h-8" />
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 mb-2">No Matching Properties Found</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Your search parameters may be too restrictive. The AI couldn't find properties matching these specific criteria in our current database.
          </p>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-left space-y-2">
            <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-brand-primary" /> Tips for searching:
            </h4>
            <ul className="text-xs text-slate-500 space-y-1.5 list-disc pl-4">
              <li>Increase your budget limit (e.g., change "under 60 lakhs" to "under 80 lakhs").</li>
              <li>Remove specific sector location limits to search wider areas.</li>
              <li>Omit highly specific preferences like "panoramic views" or "Aravalli view".</li>
              <li>Ensure your query has key requirements such as BHK count.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyGrid;
