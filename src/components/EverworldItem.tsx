import { IEverworldItem } from "@/types/types";
import React from "react";

function EverworldItem({ image, title }: IEverworldItem) {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="relative w-full aspect-[3/3]">
        <img
          src={image}
          alt="cloth"
          className="absolute inset-0 w-full h-full object-cover hover:opacity-85 transition-opacity duration-300"
        />
      </div>

      <div className="w-full p-1">
        <div className="mt-1 mb-4">
          <h3 className="text-md lg:text-3xl">{title}</h3>
        </div>

        <span className="px-4 py-1 rounded-full border text-sm border-gray-300">
          style
        </span>
      </div>
    </div>
  );
}

export default EverworldItem;
