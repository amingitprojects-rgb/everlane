import Container from "@/components/Container";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "About",
};

function About() {
  return (
    <>
      <header className="about-banner flex justify-center items-center">
        <div className="text-center text-white">
          <h2 className="text-3xl lg:text-6xl w-full lg:w-2/3 m-auto mb-4">
            We believe we can all makea difference.
          </h2>
          <p className="text-sm">
            Our way: Exceptional quality. Ethical factories. Radical
            Transparency.
          </p>
        </div>
      </header>

      <section className="my-16 text-center">
        <Container>
          <h3 className="text-2xl">
            At Everlane, we want the right choice to be as easy as putting on a
            great T-shirt. That’s why we partner with the best, ethical
            factories around the world. Source only the finest materials. And
            share those stories with you—down to the true cost of every product
            we make. It’s a new way of doing things. We call it Radical
            Transparency.
          </h3>
        </Container>
      </section>

      <section className="grid grid-cols-4 w-full">
        <div className="relative col-span-4 lg:col-span-2 w-full h-full">
          <img
            src="https://media.everlane.com/image/upload/c_scale,dpr_2.0,f_auto,q_auto:best:sensitive,w_auto/c_limit,w_1500/v1/i/fd4c03a1_b54a.png"
            alt="cloth"
          />
        </div>

        <div className="relative col-span-4 lg:col-span-2 flex items-center bg-[#e6ded8] p-6 w-full h-full">
          <div>
            <h4>Our Factories</h4>
            <h3 className="text-2xl font-bold">Our ethical approach.</h3>
            <p className="text-sm mt-8">
              We spend months finding the best factories around the world—the
              same ones that produce your favorite designer labels. We visit
              them often and build strong personal relationships with the
              owners. Each factory is given a compliance audit to evaluate
              factors like fair wages, reasonable hours, and environment. Our
              goal? A score of 90 or above for every factory.
            </p>
          </div>
        </div>

        <div className="relative col-span-4 w-full h-full">
          <div className="banner-item"></div>
        </div>
      </section>

      <section className="mt-16">
        <Container>
          <h3>Our Prices</h3>
          <h2 className="text-2xl font-bold">Radically Transparent.</h2>
          <p className="text-sm mt-8">
            We believe our customers have a right to know how much their clothes
            cost to make. We reveal the true costs behind all of our
            products—from materials to labor to transportation—then offer  them
            to you, minus the traditional retail markup.
          </p>

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-center">More to Explore</h2>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="col-span-3 lg:col-span-1">
                <Link href="">
                  <img
                    src="https://media.everlane.com/image/upload/c_scale,dpr_2.0,f_auto,q_auto:best:sensitive,w_auto/c_limit,w_1500/v1/i/541b7e07_be19.png"
                    alt="cloth"
                  />

                  <div className="bg-[#cddddd] p-6">
                    <h3 className="uppercase font-thin text-xs">AWARD</h3>
                    <h2 className="mt-2 text-xl">
                      Everlane: Recipient of the Glossy Fashion Awards
                      Sustainable Brand of the Year.
                    </h2>
                    <p className="uppercase underline text-sm mt-24 font-thin">
                      learn more →
                    </p>
                  </div>
                </Link>
              </div>

              <div className="col-span-3 lg:col-span-1">
                <Link href="">
                  <img
                    src="https://media.everlane.com/image/upload/c_scale,dpr_2.0,f_auto,q_auto:best:sensitive,w_auto/c_limit,w_1500/v1/i/884db847_737f.png"
                    alt="cloth"
                  />

                  <div className="bg-[#cddddd] p-6">
                    <h3 className="uppercase font-thin text-xs">AWARD</h3>
                    <h2 className="mt-2 text-xl">
                      We received the highest score in Remake’s 2024 Fashion
                      Accountability Report.
                    </h2>
                    <p className="uppercase underline text-sm mt-24 font-thin">
                      read more →
                    </p>
                  </div>
                </Link>
              </div>

              <div className="col-span-3 lg:col-span-1">
                <Link href="">
                  <img
                    src="https://media.everlane.com/image/upload/c_scale,dpr_2.0,f_auto,q_auto:best:sensitive,w_auto/c_limit,w_1500/v1/i/7a2339ce_9d4a.png"
                    alt="cloth"
                  />
                  <div className="bg-[#cddddd] p-6">
                    <h3 className="uppercase font-thin text-xs">
                      EVERWORLD STORY
                    </h3>
                    <h2 className="mt-2 text-xl">
                      Black Friday Fund 2023: Kickstarting regenerative grazing Company.
                    </h2>
                    <p className="uppercase underline text-sm mt-24 font-thin">
                      learn more →
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default About;
