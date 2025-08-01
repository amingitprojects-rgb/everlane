import Link from "next/link";
import React from "react";

function MegaClothing() {
  return (
    <div className="grid grid-cols-4 gap-2 place-content-center w-[80%] m-auto pb-14">
      <div className="col-span-1">
        <h3 className="font-bold mb-3">Clothing</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All Clothing</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Tees</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Tops</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Dresses</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Pants</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Denim</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Shorts & Skirts</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Sweaters</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Jackets & Blazers</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Loungewear & Intimates</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-3 grid grid-cols-3">
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/8a0c5dfd_a6d0"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/2ba02a46_552d"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/1e5280e3_1725"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default MegaClothing;
