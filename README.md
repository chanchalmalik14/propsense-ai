# PropSense AI - Intelligent Property Discovery

PropSense AI is a next-generation, AI-powered property search assistant that enables home buyers to discover properties in Gurgaon using natural language instead of restrictive traditional filter forms. 

Built for the **360 Ghar Software Developer Intern Assignment**, this application uses Large Language Models to parse user queries, extract structured filters, rank matches, and generate customized explanations for each property.

---

## 🚀 Key Features

1. **Natural Language Property Search**: Users describe their requirements in plain English (e.g., *"3BHK in Sector 50 under 1.5 Cr with parking and excellent sunlight"*).
2. **AI Query Parsing**: Utilizing OpenRouter API with `google/gemma-3-27b-it:free`, the app extracts structured criteria: BHK, Sector, Budget, Amenities, and Preferences.
3. **Smart Matching Scorer**: A custom algorithm scores each property listing out of 100 based on weighted parameters and lists matching criteria badges.
4. **Interactive Property Details Modal**: Provides full images, specifications, features, and a button to trigger a real-time **AI Property Match Summary** (explaining why a property matches the query).
5. **Bonus Feature: Property Comparison Tool**: Allows selecting up to two properties to review side-by-side in a comparative matrix.
6. **Dynamic API Configuration Panel**: Allows users to dynamically input their OpenRouter API key and select fallback models directly inside the UI.

---

## 🛠️ Technology Stack

* **Frontend**: React.js (v19), Tailwind CSS (v4), Axios, Lucide Icons, Framer Motion
* **Compiler / Bundler**: Vite (v8)
* **AI Integration**: OpenRouter API (`google/gemma-3-27b-it:free`)
* **Styling**: Modern premium theme utilizing `#0F766E` (Primary Teal) and `#14B8A6` (Secondary Teal) with dynamic CSS animations.

---

## 📐 Scoring Weight Distribution

The property matcher evaluates listings out of 100 using five key variables:
* **BHK Match (25%)**: Exact match awards 25 points; larger properties award 20 points; smaller properties award 0 points.
* **Location Match (25%)**: Substring case-insensitive match on Sector/Location.
* **Price Limit Match (25%)**: Exact match awards 25 points; listings within 15% overflow award 10 points; otherwise 0.
* **Amenities Match (12.5%)**: Proportional points for matched requested amenities (e.g. school, gym, pool, parking).
* **Preferences Match (12.5%)**: Proportional points for desired features (e.g. good sunlight, park view).

---

## 💻 Local Setup & Installation

### 1. Clone the repository and navigate to the directory
```bash
cd "AI Property Search Assistant"
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create a `.env` file (Optional)
Create a `.env` file in the root directory and specify your OpenRouter API key:
```env
VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here
```
*Note: If you do not create a `.env` file, you can easily paste your API key directly inside the web app by clicking the **Settings Gear (⚙)** in the header.*

### 4. Run the development server
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

---

## 📂 Project Structure

```text
src/
├── assets/            # Static image and logo assets
├── components/        # Reusable UI components
│   ├── SearchBar.jsx        # Input, suggestions, recent searches, and AI feedback card
│   ├── PropertyCard.jsx     # Card details, score badges, action buttons
│   ├── PropertyGrid.jsx     # Responsive grid layout and sorting dropdowns
│   ├── PropertyModal.jsx    # Modal view and AI Summary generation triggers
│   ├── ComparisonTable.jsx  # Side-by-side comparison table
│   └── LoadingSpinner.jsx   # Looping animations with status messaging
├── data/
│   └── properties.js        # Mock dataset with 12 Gurgaon property records
├── hooks/
│   └── usePropertySearch.js # Core search, scoring list, history, and compare hooks
├── services/
│   └── openrouter.js        # Axios endpoints configurations to OpenRouter APIs
├── utils/
│   └── propertyMatcher.js   # Scoring criteria matching algorithm
├── index.css          # Tailwind import, brand styling, keyframe animations
├── App.jsx            # Application shell containing settings panels and footer
└── main.jsx           # App mounting point
```
