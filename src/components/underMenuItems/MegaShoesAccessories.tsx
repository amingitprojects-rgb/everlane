import Link from "next/link";
import React from "react";

function MegaShoesAccessories() {
  return (
    <div className="grid grid-cols-4 gap-2 place-content-center w-[70%] m-auto pb-14">
      <div className="col-span-1">
        <h3 className="font-bold mb-3">Shoes</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All Shoes</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Ballet Flats</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Sandals</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Loafers</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Heels</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Boots</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Sneakers</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Bags & Accessories</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All Bags</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Totes</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Backpacks</Link>
          </li>

          <li className="font-thin hover:underline">
            <Link href="#">Weekenders</Link>
          </li>

          <li className="font-thin hover:underline">
            <Link href="#">All Accessories</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Featured</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">Best-Sellers</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Sandal Shop</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Day Collection</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <div className="w-52 h-full flex items-center justify-center text-gray-500">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/ac3bac37_51b8"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default MegaShoesAccessories;
