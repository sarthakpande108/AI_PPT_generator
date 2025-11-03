// src/components/LayoutPlaceholder.jsx
import React from "react";

const LayoutPlaceholder = ({ item, isSelected, onClick }) => {
  const IconComp = item?.icon || null;
  return (
    <div
      onClick={onClick}
      className={`p-3 w-36 h-28 rounded-lg border flex flex-col items-center justify-center cursor-pointer ${
        isSelected ? "bg-indigo-100 border-indigo-400" : "bg-gray-50 hover:bg-gray-100"
      }`}
    >
      {IconComp ? <IconComp className="w-6 h-6 mb-2 text-indigo-500" /> : <div className="w-6 h-6 mb-2 bg-gray-200 rounded" />}
      <div className="text-sm font-semibold text-center">{item?.title || "Layout"}</div>
      <div className="text-xs text-gray-400 mt-1">{item?.description}</div>
    </div>
  );
};

export default LayoutPlaceholder;
