"use client";
import { useShoppingCartContext } from "@/context/ShoppingCartContext";
import React from "react";

function AddToCart({ id }: { id: string }) {
  const {
    handleIncreaseProductQty,
    handleDecreaseProductQty,
    getProductQty,
    handleRemoveFromCart,
  } = useShoppingCartContext();

  return (
    <div className="flex items-center gap-2 mx-auto">
      {getProductQty(parseInt(id)) == 0 ? (
        <button
          className="mt-4 w-full bg-gray-900 text-white py-3 hover:bg-black"
          onClick={() => handleIncreaseProductQty(parseInt(id))}
        >
          Add To Cart
        </button>
      ) : (
        <div className="flex justify-center items-center gap-2">
          <div className="flex justify-between items-center text-center w-24 h-8 mx-auto mt-4 border border-gray-300">
            <button
              onClick={() => handleDecreaseProductQty(parseInt(id))}
              className="text-sm text-gray-600 w-8 h-8 hover:border hover:border-gray-800"
            >
              -
            </button>

            <span className="font-semibold font-mono">
              {getProductQty(parseInt(id))}
            </span>
            <button
              onClick={() => handleIncreaseProductQty(parseInt(id))}
              className="text-sm text-gray-600 w-8 h-8 hover:border hover:border-gray-800"
            >
              +
            </button>
          </div>

          <button
            onClick={() => handleRemoveFromCart(parseInt(id))}
            className="mt-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
            >
              <path
                fill="#dd0303"
                d="M7 21q-.825 0-1.412-.587T5 19V6q-.425 0-.712-.288T4 5t.288-.712T5 4h4q0-.425.288-.712T10 3h4q.425 0 .713.288T15 4h4q.425 0 .713.288T20 5t-.288.713T19 6v13q0 .825-.587 1.413T17 21zm3-4q.425 0 .713-.288T11 16V9q0-.425-.288-.712T10 8t-.712.288T9 9v7q0 .425.288.713T10 17m4 0q.425 0 .713-.288T15 16V9q0-.425-.288-.712T14 8t-.712.288T13 9v7q0 .425.288.713T14 17"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default AddToCart;
