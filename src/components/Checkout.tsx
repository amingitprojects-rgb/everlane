import { useShoppingCartContext } from "@/context/ShoppingCartContext";
import { IProducts } from "@/types/types";
import { formatNumberWithCommas } from "@/utils/number";
import axios from "axios";
import React, { useEffect, useState } from "react";

function Checkout() {
  const [data, setData] = useState<IProducts[]>([]);

  const { cartItems } = useShoppingCartContext();

  useEffect(() => {
    axios("http://localhost:3000/products").then((res) => {
      const { data } = res;
      setData(data);
    });
  }, []);

  const totalPrice = cartItems.reduce((total, item) => {
    const selectedProduct = data.find((product) => product.id == item.id.toString());
    return total + (selectedProduct?.price || 0) * item.qty;
  }, 0)

  return (
    <div className="p-4 space-y-2">
      <div className="flex justify-between text-sm">
        <span>Subtotal:</span> <span className="font-bold">${formatNumberWithCommas(totalPrice)}</span>
      </div>
      <button className="w-full bg-green-900 text-white py-2 rounded">
        Checkout
      </button>
    </div>
  );
}

export default Checkout;
