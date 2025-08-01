import HeaderMen from "@/components/HeaderMen";
import MenShow from "@/components/MenShow";
import ProductSlider from "@/components/ProductSlider";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Men Shop",
};

function MenShop() {
  return (
    <>
    
      <HeaderMen />

      <ProductSlider category="men" page="men-store" />

      <MenShow />

    </>
  );
}

export default MenShop;
