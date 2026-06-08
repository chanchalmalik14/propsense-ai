import React, { useState, useEffect } from 'react';
import { X, Sparkles, MapPin, Maximize, AlertCircle, Calendar, ShieldCheck, Sun, School, Car } from 'lucide-react';
import { generatePropertySummary } from '../services/openrouter';

export const PropertyModal = ({ property, originalQuery, isSearchActive, onClose }) => {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset summary state when modal opens or property changes
  useEffect(() => {
    setSummary('');
    setError('');
  }, [property]);

  if (!property) return null;

  const { title, bhk, sector, location, price, area, description, amenities, preferences, image, schoolNearby, sunlight, parking } = property;

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(price / 100000).toFixed(0)} Lakhs`;
  };

  const handleGenerateSummary = async () => {
    setLoading(true);
    setError('');
    try {
      const queryToUse = originalQuery || `I want a premium ${bhk} in ${sector} with excellent facilities.`;
      const aiSummary = await generatePropertySummary(queryToUse, property);
      setSummary(aiSummary);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to generate AI summary. Please check your OpenRouter API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-fade-in-up">
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row my-8 max-h-[90vh] md:max-h-[85vh]">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-slate-900/60 text-white hover:bg-slate-950 p-2 rounded-full transition cursor-pointer shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Large Image */}
        <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-slate-100 flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <span className="bg-brand-secondary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 inline-block">
              {bhk}
            </span>
            <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
            <p className="text-xs text-slate-200 flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5" /> {location}
            </p>
          </div>
        </div>

        {/* Right Side: Scrollable Details */}
        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
          <div className="space-y-6">
            {/* Header info */}
            <div className="flex items-end justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Asking Price</span>
                <div className="text-2xl md:text-3xl font-extrabold text-brand-primary">{formatPrice(price)}</div>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Super Area</span>
                <div className="text-lg font-bold text-slate-700 flex items-center gap-1 justify-end">
                  <Maximize className="w-4 h-4 text-slate-400" />
                  {area} sq ft
                </div>
              </div>
            </div>

            {/* Quick specifications grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center">
                <Sun className={`w-5 h-5 mx-auto mb-1 ${sunlight ? 'text-amber-500' : 'text-slate-400'}`} />
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Sunlight</span>
                <span className="text-xs font-bold text-slate-700">{sunlight ? 'Excellent' : 'Standard'}</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center">
                <School className={`w-5 h-5 mx-auto mb-1 ${schoolNearby ? 'text-teal-600' : 'text-slate-400'}`} />
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Schools Nearby</span>
                <span className="text-xs font-bold text-slate-700">{schoolNearby ? 'Yes' : 'No'}</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center">
                <Car className={`w-5 h-5 mx-auto mb-1 ${parking ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Parking</span>
                <span className="text-xs font-bold text-slate-700">{parking ? 'Yes' : 'No'}</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">About Property</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
            </div>

            {/* Amenities Section */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Amenities</h4>
              <div className="flex flex-wrap gap-1.5">
                {amenities.map((amenity, i) => (
                  <span key={i} className="text-xs bg-slate-100 border border-slate-200 text-slate-600 px-3 py-1 rounded-full font-medium">
                    {amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                  </span>
                ))}
              </div>
            </div>

            {/* Preferences Section */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Property Features</h4>
              <div className="flex flex-wrap gap-1.5">
                {preferences.map((pref, i) => (
                  <span key={i} className="text-xs bg-teal-50/70 border border-teal-100 text-teal-800 px-3 py-1 rounded-full font-medium inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                    {pref.charAt(0).toUpperCase() + pref.slice(1)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI SUMMARY COMPONENT BLOCK */}
          <div className="border-t border-slate-100 pt-6 mt-6 space-y-4">
            {summary ? (
              /* Success AI Summary Card */
              <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border-l-4 border-brand-primary p-4 rounded-r-2xl animate-fade-in-up">
                <div className="flex items-center gap-1.5 text-brand-primary font-bold text-xs uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4" />
                  AI Match Summary
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-medium italic">
                  "{summary}"
                </p>
              </div>
            ) : error ? (
              /* Error Alert Card */
              <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-2xl text-slate-700 text-sm">
                <div className="flex items-center gap-1.5 text-rose-600 font-bold text-xs uppercase tracking-wider mb-2">
                  <AlertCircle className="w-4 h-4" />
                  AI Summary Failed
                </div>
                <p className="text-xs text-rose-700 font-medium">{error}</p>
                <p className="text-[10px] text-slate-400 mt-2">
                  Make sure your OpenRouter API key is configured in the settings menu at the top of the page.
                </p>
              </div>
            ) : null}

            {/* Generate Summary CTA */}
            <button
              id="ai-summary-generate-btn"
              type="button"
              onClick={handleGenerateSummary}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-700 to-teal-600 hover:from-teal-800 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-2xl transition duration-200 shadow-md cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Generating AI Summary...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                  Generate AI Match Summary
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PropertyModal;
