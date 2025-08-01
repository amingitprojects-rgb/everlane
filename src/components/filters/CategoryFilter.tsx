"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useState } from "react";

function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [categoryInput, setCategoryInput] = useState({
    BeigeHoundstooth: false,
    White: false,
    ResponsibleForestry: false,
    CamelHoundstooth: false,
    Pink: false,
    NavyAndBone: false,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;

    const updatedInput = {
      ...categoryInput,
      [name]: checked,
    };
    setCategoryInput(updatedInput);

    const activeFilters = Object.keys(updatedInput).filter(
      (key) => updatedInput[key as keyof typeof updatedInput]
    );
    const query = activeFilters
      .map((category) => (category = `${category}`))
      .join("&");
    router.push(`?${query}`);
  };

  return (
    <div className="grid grid-cols-4 gap-4 text-xs lg:text-sm mt-2">
      {Object.keys(categoryInput).map((key) => (
        <div key={key} className="col-span-2">
          <input
            onChange={handleChange}
            type="checkbox"
            name={key}
            checked={categoryInput[key as keyof typeof categoryInput]}
            className="mr-1"
          />
          <label>{key.replace(/([A-Z])/g, " $1").trim()}</label>
        </div>
      ))}

      {/* <div className="col-span-1">
        <input onChange={handleChange} type="checkbox" name="White" className="mr-1" />
        <label>White</label>
      </div>

      <div className="col-span-2">
        <input onChange={handleChange} type="checkbox" name="ResponsibleForestry" className="mr-1" />
        <label>Responsible Forestry</label>
      </div>

      <div className="col-span-2">
        <input onChange={handleChange} type="checkbox" name="CamelHoundstooth" className="mr-1" />
        <label>Camel Houndstooth</label>
      </div>

      <div className="col-span-1">
        <input onChange={handleChange} type="checkbox" name="Pink" className="mr-1" />
        <label>Pink</label>
      </div>

      <div className="col-span-2">
        <input onChange={handleChange} type="checkbox" name="NavyAndBone" className="mr-1" />
        <label>Navy / Bone</label>
      </div> */}
    </div>
  );
}

export default CategoryFilter;
