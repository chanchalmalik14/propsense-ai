import axios from 'axios';

// Get the API key from local storage or environment variables
const getApiKey = () => {
  const localKey = localStorage.getItem('openrouter_api_key');
  if (localKey && localKey.trim()) {
    return localKey.trim();
  }
  return import.meta.env.VITE_OPENROUTER_API_KEY || '';
};

// Retrieve configured model or fallback
const getModel = () => {
  return localStorage.getItem('openrouter_model') || 'openrouter/free';
};

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

/**
 * Parses user search query into structured search filters
 * @param {string} userQuery - The natural language search query
 * @returns {Promise<object>} The extracted filters
 */
export const parseUserQuery = async (userQuery) => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenRouter API key is missing. Please set it in the header settings or .env file.');
  }

  const systemPrompt = `You are a real estate assistant.
Extract search criteria from the user's natural language property search query.
Return ONLY a valid JSON object. Do not include any explanations, markdown code blocks, or conversational text.

Expected Output format:
{
  "bhk": "1BHK" | "2BHK" | "3BHK" | "4BHK" | null,
  "location": "Sector 50" | "Sector 56" | null,
  "price_limit": number | null,
  "amenities": Array of strings (e.g., ["school", "gym", "pool", "parking", "security", "power backup"]. Only include amenities mentioned or strongly implied by the query. Use lowercase singular nouns),
  "preferences": Array of strings (e.g., ["good sunlight", "park facing", "high floor", "gated community"]. Only include preferences/wishes from the query. Use lowercase)
}

Convert price phrases into absolute numbers in Indian Rupees (INR):
- "80 lakhs" / "80L" / "80 lakh" -> 8000000
- "1.5 crore" / "1.5cr" / "1.5Cr" -> 15000000
- "under 80 lakhs" -> 8000000
- "budget of 1 crore" -> 10000000
- "45L" -> 4500000
- If no price is mentioned, return null.

Convert BHK terms:
- "2 bhk" / "2bhk" / "2 bedroom" / "2 BHK" -> "2BHK"
- "3 bhk" / "3bhk" / "3 bedroom" / "3 BHK" -> "3BHK"
- "1 bhk" / "1bhk" / "1 bedroom" / "1 BHK" -> "1BHK"
- "4 bhk" / "4bhk" / "4 bedroom" / "4 BHK" -> "4BHK"

Convert sector location terms:
- Extract specific Sector number or area like "Sector 50", "Sector 56", "DLF Phase 3". If only "Gurgaon" is mentioned, location can be null. Do not include "Gurgaon" in the sector/location if a specific sector is found. E.g. "Sector 50 Gurgaon" -> "Sector 50".

Strictly return ONLY raw JSON.`;

  const userContent = `User Query: "${userQuery}"`;

  try {
    const response = await axios.post(
      OPENROUTER_URL,
      {
        model: getModel(),
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent }
        ],
        temperature: 0.1 // Keep it deterministic
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin || 'http://localhost:5173',
          'X-Title': 'PropSense AI'
        },
        timeout: 30000 // 30s timeout
      }
    );

    const content = response.data.choices[0].message.content.trim();
    
    // Clean up potential markdown formatting output by the LLM
    let cleanJson = content;
    if (cleanJson.startsWith('```')) {
      // Remove starting ```json or ``` and ending ```
      cleanJson = cleanJson.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/, '');
    }
    
    const parsedData = JSON.parse(cleanJson);
    return {
      bhk: parsedData.bhk || null,
      location: parsedData.location || null,
      price_limit: parsedData.price_limit || null,
      amenities: Array.isArray(parsedData.amenities) ? parsedData.amenities : [],
      preferences: Array.isArray(parsedData.preferences) ? parsedData.preferences : []
    };
  } catch (error) {
    console.error('OpenRouter query extraction error:', error);
    if (error.response) {
      throw new Error(`AI extraction failed: ${error.response.data?.error?.message || error.message}`);
    }
    throw error;
  }
};

/**
 * Generates an explanation for why a specific property matches the user's requirements
 * @param {string} userQuery - The original natural language search query
 * @param {object} property - The property details
 * @returns {Promise<string>} The AI generated explanation
 */
export const generatePropertySummary = async (userQuery, property) => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenRouter API key is missing. Please set it in the settings panel.');
  }

  const prompt = `User Query: "${userQuery}"

Property Details:
- Title: ${property.title}
- BHK Type: ${property.bhk}
- Sector/Location: ${property.location}
- Price: ₹${(property.price / 100000).toFixed(1)} Lakhs (INR ${property.price})
- Area: ${property.area} sq ft
- Sunlight: ${property.sunlight ? 'Excellent Natural Sunlight' : 'Standard Daylight'}
- School Nearby: ${property.schoolNearby ? 'Yes (Close to schools)' : 'No schools within walking distance'}
- Parking: ${property.parking ? 'Yes (Reserved Parking available)' : 'No private parking'}
- Amenities list: ${property.amenities.join(', ')}
- Description: ${property.description}

Write a short, engaging 2-3 sentence paragraph explaining to the buyer exactly why this property matches their requirements. Make direct reference to the specific criteria in their query (e.g. budget, sunlight, location, proximity to schools). Keep the tone professional, persuasive, and helpful.`;

  try {
    const response = await axios.post(
      OPENROUTER_URL,
      {
        model: getModel(),
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin || 'http://localhost:5173',
          'X-Title': 'PropSense AI'
        },
        timeout: 30000 // 30s timeout
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('OpenRouter summary generation error:', error);
    if (error.response) {
      throw new Error(`AI Summary generation failed: ${error.response.data?.error?.message || error.message}`);
    }
    throw error;
  }
};
