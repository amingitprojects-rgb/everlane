import Container from "@/components/Container";
import FilterProducts from "@/components/filters/FilterProducts";
import ProductItem from "@/components/ProductItem";
import { IProducts } from "@/types/types";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Women Store",
};

async function WomenStore() {
  const result = await fetch("http://localhost:3000/products?gender=women");

  const data = (await result.json()) as IProducts[];

  return (
    <Container>
      <div className="pt-54">

        <div className="flex justify-center items-center gap-3">
          <Link className="text-gray-500 hover:text-black" href='/'>Home</Link> /
          <Link className="text-gray-500 hover:text-black" href='/'>Women</Link>
        </div>

        <h2 className="text-4xl mb-6 text-center">Women Tops, Blouses & Shirts</h2>

        <FilterProducts />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mt-4">
          {data.map((item) => (
            <Link href={`women-store/${item.id}`} key={item.id}>
              <ProductItem {...item} />
            </Link>
          ))}
        </div>
      </div>
    </Container>
  );
}

export default WomenStore;
