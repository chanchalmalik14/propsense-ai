import React from 'react';
import { X, Check, Scale, AlertCircle } from 'lucide-react';

export const ComparisonTable = ({ selectedProperties, onRemove, onClear }) => {
  const count = selectedProperties.length;

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(price / 100000).toFixed(0)} Lakhs`;
  };

  if (count === 0) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg animate-fade-in-up">
      {/* Table Header */}
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-brand-primary">
          <Scale className="w-5 h-5" />
          <h3 className="font-bold text-slate-800 text-base md:text-lg">Property Comparison Tool</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-medium">
            {count === 1 ? "1 property selected (need 2 to compare)" : "2 properties selected"}
          </span>
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-rose-600 hover:text-rose-800 font-semibold cursor-pointer"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* When only 1 property is selected */}
      {count === 1 && (
        <div className="p-8 text-center text-slate-500 space-y-4">
          <div className="flex justify-center text-brand-secondary">
            <AlertCircle className="w-8 h-8 animate-pulse" />
          </div>
          <p className="text-sm font-medium">
            Click the comparison button <Scale className="w-4 h-4 inline-block text-slate-400" /> on another property card to run a side-by-side comparison.
          </p>

          <div className="max-w-xs mx-auto bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 truncate">{selectedProperties[0].title}</span>
            <button
              type="button"
              onClick={() => onRemove(selectedProperties[0].id)}
              className="text-slate-400 hover:text-rose-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Comparison Matrix when 2 properties are selected */}
      {count === 2 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs md:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="p-4 font-bold text-slate-400 uppercase tracking-wider w-1/3">Feature</th>
                {selectedProperties.map((p) => (
                  <th key={p.id} className="p-4 font-bold text-slate-800 relative w-1/3">
                    <div className="flex items-start justify-between gap-4">
                      <span className="line-clamp-2 pr-6 leading-tight">{p.title}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        className="absolute top-4 right-4 bg-slate-200 hover:bg-rose-100 hover:text-rose-600 p-1 rounded-full text-slate-500 transition cursor-pointer"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Row: Image */}
              <tr className="border-b border-slate-100">
                <td className="p-4 font-semibold text-slate-500">Preview</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="h-24 md:h-28 rounded-xl overflow-hidden bg-slate-100">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row: Price */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">Price</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4 font-extrabold text-brand-primary text-base md:text-lg">
                    {formatPrice(p.price)}
                  </td>
                ))}
              </tr>

              {/* Row: BHK Type */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">BHK Type</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4 font-bold text-slate-700">
                    {p.bhk}
                  </td>
                ))}
              </tr>

              {/* Row: Super Area */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">Super Area</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4 font-semibold text-slate-700">
                    {p.area} sq ft
                  </td>
                ))}
              </tr>

              {/* Row: Price per sq ft */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">Price/sq ft</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4 text-slate-600">
                    ₹{Math.round(p.price / p.area).toLocaleString()}/sq ft
                  </td>
                ))}
              </tr>

              {/* Row: Location */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">Location</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4 text-slate-700 font-medium">
                    {p.location}
                  </td>
                ))}
              </tr>

              {/* Row: Sunlight */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">Sunlight</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4">
                    <span className={`inline-flex items-center gap-1 font-semibold ${p.sunlight ? 'text-amber-600' : 'text-slate-500'}`}>
                      {p.sunlight ? (
                        <>
                          <Check className="w-4 h-4 text-amber-500" /> Excellent
                        </>
                      ) : (
                        "Standard"
                      )}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row: School Proximity */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">School Nearby</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4">
                    <span className={`inline-flex items-center gap-1 font-semibold ${p.schoolNearby ? 'text-teal-600' : 'text-slate-500'}`}>
                      {p.schoolNearby ? (
                        <>
                          <Check className="w-4 h-4 text-teal-500" /> Yes (DPS/Vibrant School nearby)
                        </>
                      ) : (
                        "No schools in close range"
                      )}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row: Private Parking */}
              <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">Reserved Parking</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4">
                    <span className={`inline-flex items-center gap-1 font-semibold ${p.parking ? 'text-blue-600' : 'text-slate-500'}`}>
                      {p.parking ? (
                        <>
                          <Check className="w-4 h-4 text-blue-500" /> Yes
                        </>
                      ) : (
                        "No"
                      )}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row: Key Amenities */}
              <tr className="hover:bg-slate-50/50 transition">
                <td className="p-4 font-semibold text-slate-500">Amenities list</td>
                {selectedProperties.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {p.amenities.map((a, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md">
                          {a}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ComparisonTable;
