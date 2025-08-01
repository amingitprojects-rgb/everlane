import React from "react";
import Cart from "@/app/cart/page";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Login from "./Login";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Navbar />
      <Login />
      <Cart />
      {children}
      <Footer />
    </div>
  );
}

export default Layout;
