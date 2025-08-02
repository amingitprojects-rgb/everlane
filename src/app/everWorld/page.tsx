import Container from "@/components/Container";
import EverworldItem from "@/components/EverworldItem";
import { IEverworldItem } from "@/types/types";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "EverWorld Storeis",
};

async function EverWorld() {
  const result = await fetch("http://localhost:3000/everworld", {cache: "no-store"});
  const data = (await result.json()) as IEverworldItem[];

  return (
    <>
      <Container>
        <div className="pt-52">
          <div className="w-full h-4 bg-black"></div>
          <div className="mt-4">
            <h2 className="text-6xl lg:text-9xl">everworld</h2>
            <p className="text-lg mt-4">
              We’re on a mission to clean up a dirty industry. These are the
              people, stories, and ideas that will help us get there.
            </p>
          </div>

          <div className="mt-24">
            <h2 className="text-3xl lg:text-6xl">The Latest</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
              {data.map((item) => (
                <Link
                  href={item.id}
                  key={item.id}
                  className="col-span-1 h-full"
                >
                  <EverworldItem {...item} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="w-full bg-black px-14 py-24 mt-20">
        <h3 className="text-2xl lg:text-5xl text-white mb-8">Follow us on social for more</h3>
        <Link href="/" className="text-xs p-4 px-10 bg-white text-black rounded-lg">
          @Everlane Instagram
        </Link>
      </div>
    </>
  );
}

export default EverWorld;
