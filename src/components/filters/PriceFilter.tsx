"use client";

import { useState } from "react";

const PriceFilter = () => {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);

  const handleMinChange = (value: number) => {
    if (value <= maxPrice) setMinPrice(value);
  };

  const handleMaxChange = (value: number) => {
    if (value >= minPrice) setMaxPrice(value);
  };

  return (
    <div className="w-full">

      <div className="relative flex items-center gap-2 mt-2">
        <input
          type="range"
          min={0}
          max={1000}
          value={minPrice}
          onChange={(e) => handleMinChange(Number(e.target.value))}
          className="w-full"
        />
        <input
          type="range"
          min={0}
          max={1000}
          value={maxPrice}
          onChange={(e) => handleMaxChange(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="flex justify-between text-xs mt-1">
        <span>Min: ${minPrice}</span>
        <span>Max: ${maxPrice}</span>
      </div>
    </div>
  );
};

export default PriceFilter;
