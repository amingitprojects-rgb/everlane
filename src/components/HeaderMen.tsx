"use client";
import React from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import Link from "next/link";


function HeaderMen() {
  return (
    <div className="pt-28 lg:pt-36">
      <div className="relative flex items-center justify-center min-h-[100vh] px-4 py-10 text-white text-center md:text-left bg-[url('../assets/images/banner-men.avif')] bg-cover bg-center">
        <motion.div
          className="max-w-4xl w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Men New Arrivals
          </h2>
          <h3 className="mt-4 text-sm sm:text-base md:text-lg leading-relaxed">
            Make getting dressed simple with our new
            <br className="hidden sm:block" />
            Stretch Twill 5-Pocket Pant and more.
          </h3>
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-3 mt-10 sm:justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link href="/men-store">
              <Button>shop men</Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default HeaderMen;
