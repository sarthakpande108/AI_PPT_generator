// src/components/MappingSummary.jsx
import React from "react";
import { CheckCircle, XCircle } from "lucide-react";

const MappingSummary = ({ slides = [], mappings = {}, onSelect }) => {
  return (
    <div>
      <h3 className="text-xl font-bold mb-4 flex items-center"><CheckCircle className="w-5 h-5 text-indigo-500 mr-2" /> Mapping Summary</h3>
      <div className="space-y-2">
        {slides.length === 0 && <p className="text-sm text-gray-500">No slides yet.</p>}
        {slides.map(s => (
          <div key={s.id} onClick={() => onSelect(s.id)} className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-sm">{s.title}</div>
                <div className="text-xs text-gray-500 mt-1 flex items-center">
                  {mappings[s.id] ? <><CheckCircle className="w-3 h-3 text-green-500 mr-1" /> {mappings[s.id]}</> : <><XCircle className="w-3 h-3 text-red-500 mr-1" /> Unmapped</>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MappingSummary;
