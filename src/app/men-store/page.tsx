import Container from "@/components/Container";
import ProductItem from "@/components/ProductItem";
import { IProducts } from "@/types/types";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Men Store",
};

async function MenStore() {
  const result = await fetch("http://localhost:3000/products?gender=men", {cache: "no-store"});

  const data = (await result.json()) as IProducts[];

  return (
    <Container>
      <div className="pt-54">

        <div className="flex justify-center items-center gap-3">
          <Link className="text-gray-500 hover:text-black" href='/'>Home</Link> /
          <Link className="text-gray-500 hover:text-black" href='/men-shop'>Men</Link>
        </div>

        <h2 className="text-4xl mb-6 text-center">Men Best Selling Clothing & Apparel</h2>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {data.map((item) => (
            <Link href={`men-store/${item.id}`} key={item.id}>
              <ProductItem {...item} />
            </Link>
          ))}
        </div>
      </div>
    </Container>
  );
}

export default MenStore;
