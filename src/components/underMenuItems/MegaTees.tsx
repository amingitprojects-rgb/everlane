import Link from "next/link";
import React from "react";

function MegaTees() {
  return (
    <div className="grid grid-cols-4 gap-2 place-content-center w-[70%] m-auto pb-14">
      <div className="col-span-1">
        <h3 className="font-bold mb-3">Style</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">All Tees</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Short Sleeve Tees</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Long Sleeve Tees</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Tank Tops</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Bodysuits</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-1">
        <h3 className="font-bold mb-3">Featured</h3>
        <ul className="space-y-2 text-xs">
          <li className="font-thin hover:underline">
            <Link href="#">Tee Bundles</Link>
          </li>
          <li className="font-thin hover:underline">
            <Link href="#">Tee Guide</Link>
          </li>
        </ul>
      </div>

      <div className="col-span-2 grid grid-cols-2">
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/fa0be046_b6f8"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://media.everlane.com/image/upload/c_fill,w_640,ar_4:5,q_auto:best:sensitive,dpr_2.0,f_auto/i/fde89ab6_c91b"
            alt="cloth"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

export default MegaTees;
