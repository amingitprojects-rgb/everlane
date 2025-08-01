import Link from "next/link";
import React from "react";

function MegaDresses() {
  return (
    <div className="grid grid-cols-4 gap-2 place-content-center w-[60%] m-auto pb-14">
      <div className="col-span-1">
        <h3 className="font-bold mb-3">Style</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Mini Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Midi Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Maxi Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Jumpsuits</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Fabric</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">Linen Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Cotton Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Knit Dresses</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Occasion</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">Everyday Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Day-to-Night Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Office-Ready Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Vacation Dresses</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <div className="w-52 h-full flex items-center justify-center text-gray-500">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/9761f518_fdbc"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default MegaDresses;
