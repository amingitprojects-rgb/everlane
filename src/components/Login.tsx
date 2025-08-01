"use client";
import { useIsLoginContext } from "@/context/IsLogin";
import { motion, AnimatePresence } from "framer-motion";
import Cookie from "js-cookie";
import Link from "next/link";
import React from "react";

function Login() {
  const { loginOpen, handleCloseLogin } = useIsLoginContext();
  const response = {
    token: "dofmidjm34mkfi4nl6kjs",
    expire: 7,
  };
  Cookie.set("token", response.token, { expires: response.expire });

  return (
    <AnimatePresence>
      {loginOpen && (
        <motion.div
          id="modal-backdrop"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-none flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: -30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -30 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="relative flex flex-col md:flex-row w-[90%] max-w-3xl bg-white overflow-hidden shadow-xl"
          >
            <button
              onClick={handleCloseLogin}
              className="absolute top-2 right-2 text-red-500 hover:text-gray-800 text-xl"
              aria-label="Close"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#fff"
                  d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z"
                />
              </svg>
            </button>

            <div className="relative w-full md:w-1/2 px-6 py-10 text-center">
              <button
                onClick={handleCloseLogin}
                className="absolute top-0 right-0 p-2 block lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#000"
                    d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z"
                  />
                </svg>
              </button>
              <h2 className="text-4xl font-thin text-center text-gray-700">
                Good to see you again.
              </h2>
              <p className="text-xs my-2">Please log in to your account.</p>
              <form className="flex flex-col gap-4 mt-6">
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-gray-100 px-4 py-3 text-xs outline-none focus:none"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="bg-gray-100 px-4 py-3 text-xs outline-none focus:none"
                />
                <button
                  type="submit"
                  className="uppercase bg-gray-800 hover:bg-black text-white py-3 transition"
                >
                  Log In
                </button>
              </form>
              <div className="grid grid-cols-2 gap-2 place-items-center w-full mt-8">
                <Link
                  href=""
                  className="col-span-1 p-3 border border-gray-300 hover:border-black w-full"
                >
                  Google
                </Link>
                <Link
                  href=""
                  className="col-span-1 p-3 border border-gray-300 hover:border-black w-full"
                >
                  Facebook
                </Link>
              </div>
              <p className="mt-4 text-xs">
                Don’t have an account?
                <span>
                  <Link href="" className="underline">
                    Sign up
                  </Link>
                </span>
              </p>
              <Link href="" className="underline text-xs">
                Reset password
              </Link>
            </div>
            <div className="hidden md:block w-1/2">
              <img
                src="https://media.everlane.com/image/upload/c_fill,w_640,ar_400:625,q_auto:best:sensitive,dpr_2.0,f_auto//signup-modal"
                alt="login"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Login;
