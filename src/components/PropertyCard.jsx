import React from 'react';
import { MapPin, Maximize, Check, X, Scale } from 'lucide-react';

export const PropertyCard = ({ property, onSelect, onToggleCompare, isComparing, isSearchActive }) => {
  const { title, bhk, sector, location, price, area, image, matchDetail } = property;
  const score = matchDetail?.score ?? 100;
  const badges = matchDetail?.matches ?? [];

  // Formats price in Lakhs / Crores
  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(0)} Lakhs`;
  };

  // Helper to determine score color
  const getScoreColorClass = (score) => {
    if (score >= 80) return 'bg-emerald-500 text-white border-emerald-600';
    if (score >= 60) return 'bg-amber-500 text-white border-amber-600';
    return 'bg-rose-500 text-white border-rose-600';
  };

  const selectedForCompare = isComparing(property.id);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full">
      {/* Property Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Match Score Badge (only shows if search filters are active) */}
        {isSearchActive && (
          <div className={`absolute top-4 right-4 flex items-center justify-center font-bold px-3 py-1.5 rounded-full text-xs md:text-sm shadow-md border ${getScoreColorClass(score)}`}>
            {score}% Match
          </div>
        )}

        {/* BHK Type overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-md">
          {bhk}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-grow flex flex-col">
        {/* Header (Price and Title) */}
        <div className="flex items-start justify-between mb-2">
          <h4 className="text-xl font-bold text-slate-900 font-sans tracking-tight">
            {formatPrice(price)}
          </h4>
          <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <Maximize className="w-3.5 h-3.5" />
            {area} sq ft
          </span>
        </div>

        <h3 className="text-base font-semibold text-slate-800 line-clamp-1 mb-1" title={title}>
          {title}
        </h3>

        {/* Location */}
        <p className="text-xs text-slate-400 flex items-center gap-1 mb-4">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
          <span className="truncate">{location}</span>
        </p>

        {/* AI Match Badges (if search is active) */}
        {isSearchActive && badges.length > 0 && (
          <div className="border-t border-slate-100 pt-3 mb-4 flex-grow">
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">AI Match Verdict</div>
            <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-hidden">
              {badges.slice(0, 3).map((badge, idx) => (
                <span
                  key={idx}
                  className={`text-[10px] md:text-xs px-2.5 py-0.5 rounded-full font-medium inline-flex items-center gap-1 border ${
                    badge.matched
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}
                >
                  {badge.matched ? (
                    <Check className="w-3 h-3 flex-shrink-0" />
                  ) : (
                    <X className="w-3 h-3 flex-shrink-0" />
                  )}
                  {badge.label}
                </span>
              ))}
              {badges.length > 3 && (
                <span className="text-[10px] md:text-xs bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full">
                  +{badges.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Buttons / Actions */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-2">
          {/* View Details Button */}
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="flex-grow bg-brand-primary hover:bg-brand-primary-hover text-white text-center py-2 rounded-xl text-xs md:text-sm font-semibold transition cursor-pointer shadow-xs"
          >
            View Details
          </button>

          {/* Compare Button */}
          <button
            type="button"
            onClick={() => onToggleCompare(property)}
            className={`p-2 rounded-xl border transition cursor-pointer flex items-center justify-center ${
              selectedForCompare
                ? 'bg-brand-secondary/10 text-brand-primary border-brand-secondary'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-slate-700'
            }`}
            title={selectedForCompare ? "Remove from Comparison" : "Add to Comparison"}
          >
            <Scale className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
