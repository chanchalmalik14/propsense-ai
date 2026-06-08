import React, { useState } from 'react';
import { usePropertySearch } from '../hooks/usePropertySearch';
import SearchBar from '../components/SearchBar';
import PropertyGrid from '../components/PropertyGrid';
import PropertyModal from '../components/PropertyModal';
import ComparisonTable from '../components/ComparisonTable';
import LoadingSpinner from '../components/LoadingSpinner';
import { Scale, Sparkles, Home as HomeIcon, X, Sliders, ChevronDown, ChevronUp } from 'lucide-react';

export const Home = () => {
  const {
    rawQuery,
    searchFilters,
    searchResults,
    loading,
    error,
    comparisonList,
    searchHistory,
    executeSearch,
    clearSearch,
    toggleCompare,
    clearCompare,
    isComparing
  } = usePropertySearch();

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showComparisonPanel, setShowComparisonPanel] = useState(false);

  const handleSelectProperty = (property) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
  };

  const isSearchActive = searchFilters !== null;

  return (
    <div className="space-y-12 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-20 text-center rounded-3xl bg-gradient-to-b from-teal-900 via-teal-950 to-slate-900 text-white shadow-xl px-6">
        {/* Background decorative glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl translate-y-1/2"></div>

        <div className="relative max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 text-brand-secondary px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider animate-pulse">
            <Sparkles className="w-4.5 h-4.5" />
            AI-Powered Discovery Engine
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-slate-100 font-display">
            Find Properties That <span className="text-brand-secondary bg-clip-text">Understand</span> Your Needs
          </h1>
          
          <p className="text-base md:text-lg text-slate-300 max-w-xl mx-auto font-light leading-relaxed">
            Describe your dream home in natural language and let AI extract filters, rank listings, and match you instantly.
          </p>

          {/* Integration of Search Component */}
          <div className="pt-4">
            <SearchBar
              onSearch={executeSearch}
              onClear={clearSearch}
              currentFilters={searchFilters}
              rawQuery={rawQuery}
              loading={loading}
              history={searchHistory}
            />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* API Error Warning */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-5 rounded-2xl flex items-start gap-3 shadow-xs animate-fade-in-up">
            <div className="bg-rose-100 p-1.5 rounded-lg text-rose-600 flex-shrink-0">
              <X className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm md:text-base">Search Request Failed</h4>
              <p className="text-xs md:text-sm text-rose-700 mt-1">{error}</p>
              <p className="text-xs text-slate-500 mt-2">
                Make sure your OpenRouter API Key is entered correctly by clicking the **Settings Gear (⚙)** in the header.
              </p>
            </div>
          </div>
        )}

        {/* Comparison Table Section (Static placement when panel toggled open) */}
        {comparisonList.length > 0 && showComparisonPanel && (
          <section id="comparison-section" className="scroll-mt-6 animate-fade-in-up">
            <ComparisonTable
              selectedProperties={comparisonList}
              onRemove={(id) => toggleCompare({ id })}
              onClear={clearCompare}
            />
          </section>
        )}

        {/* Loader or Grid */}
        {loading ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <LoadingSpinner />
          </div>
        ) : (
          <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
            <PropertyGrid
              properties={searchResults}
              onSelect={handleSelectProperty}
              onToggleCompare={toggleCompare}
              isComparing={isComparing}
              isSearchActive={isSearchActive}
            />
          </section>
        )}
      </main>

      {/* Floating Comparison Tray (Sticky bottom bar) */}
      {comparisonList.length > 0 && (
        <div className="fixed bottom-6 inset-x-4 max-w-4xl mx-auto z-45 bg-slate-900/95 backdrop-blur-md text-white px-5 py-4 rounded-2xl shadow-2xl flex items-center justify-between border border-slate-800 transition-all duration-300 animate-fade-in-up">
          <div className="flex items-center gap-3">
            <div className="bg-brand-secondary p-2 rounded-xl text-slate-950">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm md:text-base">Compare Properties</h4>
              <p className="text-xs text-slate-400">
                {comparisonList.length === 1
                  ? "Select 1 more property to run side-by-side comparison"
                  : "2 of 2 properties selected for comparison"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowComparisonPanel(!showComparisonPanel);
                if (!showComparisonPanel) {
                  // Smooth scroll to comparison segment
                  setTimeout(() => {
                    document.getElementById('comparison-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              disabled={comparisonList.length < 2}
              className="bg-brand-secondary hover:bg-brand-secondary-hover disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition flex items-center gap-1 cursor-pointer"
            >
              {showComparisonPanel ? (
                <>
                  Hide Comparison <ChevronDown className="w-4 h-4" />
                </>
              ) : (
                <>
                  Compare Now <ChevronUp className="w-4 h-4" />
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={clearCompare}
              className="text-xs text-slate-400 hover:text-white px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Detailed Modal view */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          originalQuery={rawQuery}
          isSearchActive={isSearchActive}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Home;
