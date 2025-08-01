"use client";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { IProducts } from "@/types/types";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface IProductSliderProps {
  category: "women" | "men";
  page: "women-store" | "men-store";
}

const ProductSlider = ({ category, page }: IProductSliderProps) => {
  const [products, setProducts] = useState<IProducts[]>([]);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/products?gender=${category}`)
      .then((res) => setProducts(res.data));
  }, [category]);

  return (
    <section className="relative px-4 py-12 mb-14">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">New Arrivals</h2>
        <Link
          href={`/${page}`}
          className="text-sm font-medium text-gray-600 hover:underline"
        >
          View All →
        </Link>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute bottom-0 left-[37%] lg:left-[47%] z-10">
        <button
          ref={prevRef}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/70 backdrop-blur-lg flex items-center justify-center text-gray-700 hover:bg-gray-100 shadow-lg hover:shadow-lg transition-all duration-300"
        >
          <ChevronLeft size={20} />
        </button>
      </div>
      <div className="absolute bottom-0 right-[37%] lg:right-[47%] z-10">
        <button
          ref={nextRef}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/70 backdrop-blur-lg flex items-center justify-center text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg transition-all duration-300"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        spaceBetween={16}
        slidesPerView={2}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
          onBeforeInit={(swiper) => {
            if (swiper.params.navigation && typeof swiper.params.navigation !== "boolean"){
              swiper.params.navigation.prevEl = prevRef.current!;
              swiper.params.navigation.nextEl = nextRef.current!;
            }
          }}
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 24,
          },
        }}
      >
        {products.slice(0, 8).map((product) => (
          <SwiperSlide key={product.id}>
            <div className="group bg-white rounded-xl transition overflow-hidden h-full">
              <div className="w-full h-auto overflow-hidden">
                <Link href={`/${page}/${product.id}`}>
                  <div>
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 duration-400 transition"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium text-gray-600 mb-1 line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-gray-800 font-bold text-sm">
                      ${product.price}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ProductSlider;
