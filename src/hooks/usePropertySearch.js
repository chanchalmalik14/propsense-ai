import { useState, useEffect } from 'react';
import { properties as mockProperties } from '../data/properties';
import { parseUserQuery } from '../services/openrouter';
import { matchProperty } from '../utils/propertyMatcher';

export const usePropertySearch = () => {
  const [rawQuery, setRawQuery] = useState('');
  const [searchFilters, setSearchFilters] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [comparisonList, setComparisonList] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);

  // Load search history from localStorage on mount
  useEffect(() => {
    const history = localStorage.getItem('propsense_search_history');
    if (history) {
      try {
        setSearchHistory(JSON.parse(history));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Initialize search results with all properties (100% score) on mount
  useEffect(() => {
    const defaultResults = mockProperties.map(prop => ({
      ...prop,
      matchDetail: { score: 100, matches: [] }
    }));
    setSearchResults(defaultResults);
  }, []);

  const executeSearch = async (query) => {
    if (!query || !query.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setRawQuery(query);

    try {
      // 1. Get parsed filters from AI
      const filters = await parseUserQuery(query);
      setSearchFilters(filters);

      // 2. Score properties based on filters
      const scoredProperties = mockProperties.map(prop => {
        const matchDetail = matchProperty(prop, filters);
        return {
          ...prop,
          matchDetail
        };
      });

      // 3. Sort properties: highest match score first, then break ties with price ascending
      const sortedResults = scoredProperties.sort((a, b) => {
        if (b.matchDetail.score !== a.matchDetail.score) {
          return b.matchDetail.score - a.matchDetail.score;
        }
        return a.price - b.price; // cheaper first if match score is same
      });

      setSearchResults(sortedResults);

      // 4. Update search history (keep unique top 5 searches)
      const cleanQuery = query.trim();
      const updatedHistory = [
        cleanQuery,
        ...searchHistory.filter(q => q.toLowerCase() !== cleanQuery.toLowerCase())
      ].slice(0, 5);

      setSearchHistory(updatedHistory);
      localStorage.setItem('propsense_search_history', JSON.stringify(updatedHistory));

    } catch (err) {
      console.error('Search execution error:', err);
      setError(err.message || 'Something went wrong while processing your request.');
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setRawQuery('');
    setSearchFilters(null);
    const defaultResults = mockProperties.map(prop => ({
      ...prop,
      matchDetail: { score: 100, matches: [] }
    }));
    setSearchResults(defaultResults);
    setError(null);
  };

  const toggleCompare = (property) => {
    setComparisonList(prevList => {
      const exists = prevList.some(item => item.id === property.id);
      if (exists) {
        // Remove from compare
        return prevList.filter(item => item.id !== property.id);
      } else {
        // Add to compare (max 2 items)
        if (prevList.length >= 2) {
          alert("You can compare a maximum of 2 properties at a time. Please remove one first.");
          return prevList;
        }
        return [...prevList, property];
      }
    });
  };

  const clearCompare = () => {
    setComparisonList([]);
  };

  const isComparing = (propertyId) => {
    return comparisonList.some(item => item.id === propertyId);
  };

  return {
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
  };
};
