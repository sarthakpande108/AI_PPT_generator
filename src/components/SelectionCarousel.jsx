// src/components/SelectionCarousel.jsx
import React, { useRef } from "react";

const SelectionCarousel = ({ title, items = [], selectedId, onSelect, RenderItem, Icon }) => {
  const ref = useRef(null);

  const scroll = (dir) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir === "left" ? -260 : 260, behavior: "smooth" });
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3 flex items-center text-gray-800">
        {Icon && <Icon className="w-5 h-5 text-indigo-500 mr-2" />}
        {title}
      </h3>

      <div className="relative">
        <button onClick={() => scroll("left")} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-1 rounded-full shadow">
          ‹
        </button>

        <div ref={ref} className="flex overflow-x-auto gap-4 px-6 py-2 scrollbar-hide">
          {items.map((it) => (
            <div key={it.id || it.title} className="flex-shrink-0" onClick={() => onSelect(it.id || it.title)}>
              <RenderItem item={it} isSelected={(it.id || it.title) === selectedId} onClick={() => onSelect(it.id || it.title)} />
            </div>
          ))}
        </div>

        <button onClick={() => scroll("right")} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-1 rounded-full shadow">
          ›
        </button>
      </div>
    </div>
  );
};

export default SelectionCarousel;
