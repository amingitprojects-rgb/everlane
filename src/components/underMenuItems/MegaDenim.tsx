import Link from "next/link";
import React from "react";

function MegaDenim() {
  return (
    <div className="grid grid-cols-4 gap-2 place-content-center w-[70%] m-auto pb-14">
      <div className="col-span-1">
        <h3 className="font-bold mb-3">By Fit</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All Denim</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Straight Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Wide-Leg Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Barrel Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Baggy & Relaxed Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Slim Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Skinny Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Curvy Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Jean Shorts</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Denim Shirts & Jackets</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Rise</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">High-Rise Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Mid-Rise Jeans</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Low-Rise Jeans</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-2 grid grid-cols-2">
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/9b29f93c_1992"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/9b29f93c_a67e"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default MegaDenim;
