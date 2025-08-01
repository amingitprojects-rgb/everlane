"use client";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";

function FilterProducts() {
  const [isOpenFilter, setIsOpenFilter] = useState(false);

  const handleOpenFilter = () => {
    setIsOpenFilter(true);
  };

  const handleCloseFilter = () => {
    setIsOpenFilter(false);
  };

  return (
    <>
      <button
        onClick={handleOpenFilter}
        className="uppercase p-2 border border-gray-300 text-xs font-thin"
      >
        all filters
      </button>

      <AnimatePresence>
        {isOpenFilter && (
          <motion.div
            className="fixed inset-0 z-50 flex justify-end bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-[90%] lg:w-1/3 bg-white h-full shadow-2xl flex flex-col overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4 }}
            >
              <div className="flex justify-between items-center p-6">
                <h2 className="text-lg font-medium">Filters</h2>
                <button onClick={handleCloseFilter} aria-label="Close cart">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#000"
                      d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z"
                    />
                  </svg>
                </button>
              </div>

              <div className="p-6">
                <label className="text-xl font-bold">Categories:</label>
                <CategoryFilter />
              </div>

              <div className="p-6">
                <label className="text-xl font-bold">Price:</label>
                <PriceFilter />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default FilterProducts;
