import React from "react";

function Button({ children }: { children: React.ReactNode }) {
  return (
    <button className="bg-white px-23 py-3 text-black text-xs font-thin uppercase tracking-wider hover:bg-gray-800 hover:text-white transition duration-400">
      {children}
    </button>
  );
}

export default Button;
