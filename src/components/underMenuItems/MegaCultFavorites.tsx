import Link from "next/link";
import React from "react";

function MegaCultFavorites() {
  return (
    <div className="grid grid-cols-4 gap-2 place-content-center w-[80%] m-auto pb-14">
      <div className="col-span-1">
        <h3 className="font-bold mb-3">Featured</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All Cult Favorites</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Cult Favorites Lookbook</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Way-High Jean Family</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Box-Cut Tee Family</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Boxy Sweater Family</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">The Boxy Sweater Family</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-3 grid grid-cols-3">
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/59dad9c4_02d4"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/bb683c18_7ac1"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/69cc5e9e_16df"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default MegaCultFavorites;
