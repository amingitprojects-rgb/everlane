"use client";
import React from "react";
import Button from "./Button";
import Link from "next/link";
import { motion } from "framer-motion";

function Header() {
  return (
    <div className="pt-28 lg:pt-36">
      <div className="relative flex items-center justify-center min-h-[100vh] px-4 py-10 text-white text-center md:text-left bg-[url('../assets/images/banner.jpg')] bg-cover bg-center">
        <motion.div
          className="max-w-4xl w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Up to 30% Off Essentials
          </h2>
          <h3 className="mt-4 text-sm sm:text-base md:text-lg leading-relaxed">
            Wardrobe must-haves for the <br className="hidden sm:block" />
            season at better prices. For a limited time only.
          </h3>
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-3 mt-10 sm:justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link href="/women-store">
              <Button>shop women</Button>
            </Link>
            <Link href="/men-store">
              <Button>shop men</Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Header;
