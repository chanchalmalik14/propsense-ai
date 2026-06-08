/**
 * Scores a single property against extracted search filters
 * @param {object} property - The property from the mock database
 * @param {object} filters - The extracted search filters from OpenRouter
 * @returns {object} { score: number, matches: Array<{ label: string, matched: boolean, type: string }> }
 */
export const matchProperty = (property, filters) => {
  if (!filters) {
    return { score: 100, matches: [] };
  }

  let bhkScore = 25;
  let locationScore = 25;
  let priceScore = 25;
  let amenitiesScore = 12.5;
  let preferencesScore = 12.5;

  const matches = [];

  // 1. BHK Matching (25%)
  if (filters.bhk) {
    const propertyBhkNum = parseInt(property.bhk);
    const filterBhkNum = parseInt(filters.bhk);
    
    const isExactBhk = property.bhk.toLowerCase() === filters.bhk.toLowerCase();
    
    if (isExactBhk) {
      bhkScore = 25;
      matches.push({
        label: `Matches ${property.bhk}`,
        matched: true,
        type: 'bhk'
      });
    } else if (!isNaN(propertyBhkNum) && !isNaN(filterBhkNum) && propertyBhkNum >= filterBhkNum) {
      // Property is larger than requested, which is acceptable but not exact
      bhkScore = 20;
      matches.push({
        label: `${property.bhk} (Larger than ${filters.bhk})`,
        matched: true,
        type: 'bhk'
      });
    } else {
      bhkScore = 0;
      matches.push({
        label: `${property.bhk} (Wanted ${filters.bhk})`,
        matched: false,
        type: 'bhk'
      });
    }
  }

  // 2. Location/Sector Matching (25%)
  if (filters.location) {
    const cleanFilterLoc = filters.location.toLowerCase().replace(/gurgaon/gi, '').trim();
    const cleanPropLoc = property.location.toLowerCase();
    const cleanPropSector = property.sector.toLowerCase();
    
    const isLocMatch = cleanPropLoc.includes(cleanFilterLoc) || cleanPropSector.includes(cleanFilterLoc) || cleanFilterLoc.includes(property.sector.toLowerCase());
    
    if (isLocMatch) {
      locationScore = 25;
      matches.push({
        label: `In ${property.sector}`,
        matched: true,
        type: 'location'
      });
    } else {
      locationScore = 0;
      matches.push({
        label: `In ${property.sector} (Wanted ${filters.location})`,
        matched: false,
        type: 'location'
      });
    }
  }

  // 3. Price/Budget Matching (25%)
  if (filters.price_limit) {
    const formattedLimit = formatPriceInLakhs(filters.price_limit);
    
    if (property.price <= filters.price_limit) {
      priceScore = 25;
      matches.push({
        label: `Within Budget (Under ₹${formattedLimit})`,
        matched: true,
        type: 'price'
      });
    } else if (property.price <= filters.price_limit * 1.15) {
      // Within 15% overflow
      priceScore = 10;
      const percentOver = Math.round(((property.price - filters.price_limit) / filters.price_limit) * 100);
      matches.push({
        label: `Over Budget by ${percentOver}% (₹${formatPriceInLakhs(property.price)} vs ₹${formattedLimit})`,
        matched: false,
        type: 'price'
      });
    } else {
      priceScore = 0;
      matches.push({
        label: `Over Budget (₹${formatPriceInLakhs(property.price)} vs ₹${formattedLimit})`,
        matched: false,
        type: 'price'
      });
    }
  }

  // Helper check for amenities
  const hasAmenity = (property, amenityName) => {
    const name = amenityName.toLowerCase();
    
    if (name === 'school' || name === 'schools' || name.includes('school')) {
      return property.schoolNearby;
    }
    if (name === 'parking' || name === 'car parking') {
      return property.parking;
    }
    if (name === 'sunlight' || name === 'sun' || name.includes('sunlight')) {
      return property.sunlight;
    }
    
    // Check inside property amenities list
    return property.amenities.some(a => a.toLowerCase().includes(name) || name.includes(a.toLowerCase()));
  };

  // Helper check for preferences
  const hasPreference = (property, prefName) => {
    const name = prefName.toLowerCase();
    
    if (name.includes('sunlight') || name.includes('sun') || name.includes('bright')) {
      return property.sunlight;
    }
    if (name.includes('school')) {
      return property.schoolNearby;
    }
    if (name.includes('parking')) {
      return property.parking;
    }
    
    // Check inside property preferences list or amenities
    return property.preferences.some(p => p.toLowerCase().includes(name) || name.includes(p.toLowerCase())) ||
           property.amenities.some(a => a.toLowerCase().includes(name) || name.includes(a.toLowerCase()));
  };

  // 4. Amenities Matching (12.5%)
  if (filters.amenities && filters.amenities.length > 0) {
    let matchedCount = 0;
    
    filters.amenities.forEach(amenity => {
      const matchFound = hasAmenity(property, amenity);
      if (matchFound) {
        matchedCount++;
        matches.push({
          label: `Has ${capitalizeFirst(amenity)}`,
          matched: true,
          type: 'amenity'
        });
      } else {
        matches.push({
          label: `No ${capitalizeFirst(amenity)}`,
          matched: false,
          type: 'amenity'
        });
      }
    });
    
    amenitiesScore = (matchedCount / filters.amenities.length) * 12.5;
  }

  // 5. Preferences Matching (12.5%)
  if (filters.preferences && filters.preferences.length > 0) {
    let matchedCount = 0;
    
    filters.preferences.forEach(preference => {
      const matchFound = hasPreference(property, preference);
      if (matchFound) {
        matchedCount++;
        matches.push({
          label: `Pref: ${capitalizeFirst(preference)}`,
          matched: true,
          type: 'preference'
        });
      } else {
        matches.push({
          label: `No ${capitalizeFirst(preference)}`,
          matched: false,
          type: 'preference'
        });
      }
    });
    
    preferencesScore = (matchedCount / filters.preferences.length) * 12.5;
  }

  const totalScore = Math.round(bhkScore + locationScore + priceScore + amenitiesScore + preferencesScore);

  return {
    score: totalScore,
    matches: matches
  };
};

// Formats price in Lakhs / Crores for display in badges
const formatPriceInLakhs = (price) => {
  if (price >= 10000000) {
    return `${(price / 10000000).toFixed(1)}Cr`;
  }
  return `${(price / 100000).toFixed(0)}L`;
};

const capitalizeFirst = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};
