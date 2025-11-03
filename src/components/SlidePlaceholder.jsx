// src/components/SlidePlaceholder.jsx
import React from "react";
import { FileText } from "lucide-react";

const SlidePlaceholder = ({ slideNumber, content }) => (
  <div className="bg-white border rounded-xl shadow-md p-4 flex flex-col items-start justify-between w-48 h-32">
    <div className="flex items-center gap-2">
      <FileText className="w-5 h-5 text-indigo-500" />
      <h4 className="font-semibold text-sm">Slide {slideNumber}</h4>
    </div>
    <p className="text-xs text-gray-600 mt-2 line-clamp-4">{content?.slice(0, 140) || "No content yet"}</p>
  </div>
);

export default SlidePlaceholder;
