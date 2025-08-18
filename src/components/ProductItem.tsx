import { IProducts } from "@/types/types";
import Image from "next/image";
import React from "react";

function ProductItem({
  title,
  price,
  image,
  description,
  category,
}: IProducts) {
  return (
    <div className="relative pb-4">
      <div>
        <Image src={image} alt="cloth" />
      </div>

      <div className="w-full p-1">
        <div className="mt-1">
          <h3 className="text-sm">{title}</h3>
          <h4 className="text-sm font-bold my-1">${price}</h4>
        </div>

        <h4 className="text-gray-700 text-xs">{category}</h4>

        <p className="text-xs text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}

export default ProductItem;
