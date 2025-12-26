import {
  ICartItems,
} from "@/context/ShoppingCartContext";
import { IProducts } from "@/types/types";
import axios from "axios";
import React, { useEffect, useState } from "react";
import AddToCart from "./AddToCart";

function CartItems({ id }: ICartItems) {
  const [data, setData] = useState({} as IProducts);

  useEffect(() => {
    axios(`http://localhost:3000/products/${id}`).then((res) => {
      const { data } = res;
      setData(data);
    });
  }, []);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      <div className="flex gap-4">
        <div className="w-40 h-56">
          <img src={data.image} alt="cloth" />
        </div>

        <div>
          <div className="flex-1">
            <p className="text-sm font-medium">{data.title}</p>
            <p className="text-sm text-gray-600 mt-2">${data.price}</p>
          </div>

          <AddToCart id={id.toString()} />
        </div>
      </div>
    </div>
  );
}

export default CartItems;


