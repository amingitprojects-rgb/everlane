"use client";
import Link from "next/link";
import React from "react";

export default function MenuItemNewArrivals() {
  return (
    <div className="grid grid-cols-4 gap-2 place-content-center w-[70%] m-auto pb-14">
      <div className="col-span-1">
        <h3 className="font-bold mb-3">New Arrivals</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All New Arrivals</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">New to Everlane?</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Clean Luxury. Better For You.</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Featured</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">The Linen Shop</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Dress Shop</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Sandal Shop</Link>
          </li>

          <li className="font-thin hover:underline">
            <Link href="#">The Vacation Shop</Link>
          </li>

          <li className="font-thin hover:underline">
            <Link href="#">The Wear to Work Edit</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Trending Now</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">Off-Duty Collection</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Summer Shirting</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Summer Sets</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Pops of Color</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <div className="w-52 h-full flex items-center justify-center text-gray-500">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/2b3f0261_8e25"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}
