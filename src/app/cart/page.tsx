"use client";
import { motion, AnimatePresence } from "framer-motion";
import CartItems from "@/components/CartItems";
import Checkout from "@/components/Checkout";
import { useShoppingCartContext } from "@/context/ShoppingCartContext";

function Cart() {
  const { cartItems, isCartOpen, closeCart, cartTotalQty } =
    useShoppingCartContext();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-[90%] lg:w-1/3 bg-white h-full flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4 }}
          >
            <div className="flex justify-between items-center p-4">
              <h2 className="text-lg font-medium">Your Bag ({cartTotalQty})</h2>

              <button onClick={closeCart}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
                  <path
                    fill="black"
                    d="M12 10.586l4.95-4.95 1.414 1.414L13.414 12l4.95 4.95-1.414 1.414L12 13.414l-4.95 4.95-1.414-1.414L10.586 12l-4.95-4.95L7.05 5.636z"
                  />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {cartItems.map((item) => (
                <CartItems key={item.id} {...item} />
              ))}
            </div>

            <div className="p-4 bg-white">
              <Checkout />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Cart;
