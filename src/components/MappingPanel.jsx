// src/components/MappingPanel.jsx
import React from "react";

const MappingPanel = ({ slides = [], onMap }) => {
  const [localMap, setLocalMap] = React.useState({});

  const handleChange = (slideId, val) => {
    const next = { ...localMap, [slideId]: val };
    setLocalMap(next);
    onMap && onMap(next);
  };

  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <h3 className="font-semibold mb-3">Quick Map</h3>
      {slides.map(s => (
        <div key={s.id} className="mb-2">
          <div className="text-sm font-medium">{s.title}</div>
          <input type="text" className="mt-1 w-full border rounded px-2 py-1 text-sm" placeholder="Layout id or title" value={localMap[s.id] || ""} onChange={(e) => handleChange(s.id, e.target.value)} />
        </div>
      ))}
    </div>
  );
};

export default MappingPanel;
