import AddToCart from "@/components/AddToCart";
import Container from "@/components/Container";
import { IProducts } from "@/types/types";
import Link from "next/link";
import React from "react";

interface IProducProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<null>;
}

async function ProductMen({ params }: IProducProps) {
  const sizes = ["XXS", "XS", "S", "M", "L", "XL", "XXl"];

  const { id } = await params;
  const result = await fetch(`http://localhost:3000/products/${id}`);

  const data = (await result.json()) as IProducts;

  return (
    <Container>
      <div className="grid grid-cols-12 gap-2 pt-52 pb-10">
        <div className="col-span-12 lg:col-span-4">
          <img src={data.image} alt="cloth" />
        </div>

        <div className="col-span-4 hidden lg:table">
          <img src={data.imageCloth} alt="cloth" />
        </div>

        <div className="col-span-12 lg:col-span-4 px-2">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl">{data.title}</h3>
            <h4 className="text-2xl">${data.price}</h4>
          </div>

          <div className="flex items-center mt-2">
            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  d="m7.625 6.4l2.8-3.625q.3-.4.713-.587T12 2t.863.188t.712.587l2.8 3.625l4.25 1.425q.65.2 1.025.738t.375 1.187q0 .3-.088.6t-.287.575l-2.75 3.9l.1 4.1q.025.875-.575 1.475t-1.4.6q-.05 0-.55-.075L12 19.675l-4.475 1.25q-.125.05-.275.063T6.975 21q-.8 0-1.4-.6T5 18.925l.1-4.125l-2.725-3.875q-.2-.275-.288-.575T2 9.75q0-.625.363-1.162t1.012-.763z"
                />
              </svg>
            </i>

            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  d="m7.625 6.4l2.8-3.625q.3-.4.713-.587T12 2t.863.188t.712.587l2.8 3.625l4.25 1.425q.65.2 1.025.738t.375 1.187q0 .3-.088.6t-.287.575l-2.75 3.9l.1 4.1q.025.875-.575 1.475t-1.4.6q-.05 0-.55-.075L12 19.675l-4.475 1.25q-.125.05-.275.063T6.975 21q-.8 0-1.4-.6T5 18.925l.1-4.125l-2.725-3.875q-.2-.275-.288-.575T2 9.75q0-.625.363-1.162t1.012-.763z"
                />
              </svg>
            </i>

            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  d="m7.625 6.4l2.8-3.625q.3-.4.713-.587T12 2t.863.188t.712.587l2.8 3.625l4.25 1.425q.65.2 1.025.738t.375 1.187q0 .3-.088.6t-.287.575l-2.75 3.9l.1 4.1q.025.875-.575 1.475t-1.4.6q-.05 0-.55-.075L12 19.675l-4.475 1.25q-.125.05-.275.063T6.975 21q-.8 0-1.4-.6T5 18.925l.1-4.125l-2.725-3.875q-.2-.275-.288-.575T2 9.75q0-.625.363-1.162t1.012-.763z"
                />
              </svg>
            </i>

            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#000"
                  d="m7.625 6.4l2.8-3.625q.3-.4.713-.587T12 2t.863.188t.712.587l2.8 3.625l4.25 1.425q.65.2 1.025.738t.375 1.187q0 .3-.088.6t-.287.575l-2.75 3.9l.1 4.1q.025.875-.575 1.475t-1.4.6q-.05 0-.55-.075L12 19.675l-4.475 1.25q-.125.05-.275.063T6.975 21q-.8 0-1.4-.6T5 18.925l.1-4.125l-2.725-3.875q-.2-.275-.288-.575T2 9.75q0-.625.363-1.162t1.012-.763z"
                />
              </svg>
            </i>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="#9f8b8b"
                d="m7.625 6.4l2.8-3.625q.3-.4.713-.587T12 2t.863.188t.712.587l2.8 3.625l4.25 1.425q.65.2 1.025.738t.375 1.187q0 .3-.088.6t-.287.575l-2.75 3.9l.1 4.1q.025.875-.575 1.475t-1.4.6q-.05 0-.55-.075L12 19.675l-4.475 1.25q-.125.05-.275.063T6.975 21q-.8 0-1.4-.6T5 18.925l.1-4.125l-2.725-3.875q-.2-.275-.288-.575T2 9.75q0-.625.363-1.162t1.012-.763z"
              />
            </svg>
          </div>

          <div className="mt-4">
            <h3 className="text-gray-700 text-sm">{data.category}</h3>
            <h4 className="text-gray-500 text-xs">{data.description}</h4>
          </div>

          <div className="mt-14">
            <h3>SIZE</h3>
            <div className="grid grid-cols-4 gap-1 mt-2">
              {sizes.map((item) => (
                <Link href="" key={item}>
                  <div className="col-span-1 px-1 py-2 text-center border border-gray-300 hover:border-black">
                    {item}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <p className="mt-8 text-xs">Model is 6′2″, wearing a size M</p>
          <Link href="" className="uppercase mt-2 underline text-xs">
            size guide
          </Link>

          <div>
            <AddToCart id={id} />
          </div>
        </div>
      </div>
    </Container>
  );
}

export default ProductMen;
