"use client";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";

type MegaMenuProps = {
  isOpen: boolean;
  children: React.ReactNode;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};

const MegaMenu = ({
  isOpen,
  children,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="absolute left-0 top-full w-full bg-white shadow-2xl z-40"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <div className="max-w-7xl mx-auto px-6 py-6">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;
