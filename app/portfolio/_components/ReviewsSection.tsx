"use client";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { customerReviews } from "@/data/customerReviews";
import ReviewCard from "./ReviewCard";
import SliderControls from "./SliderControls";

const ReviewsSection = () => {
  return (
    <section className="bg-white/30 text-white py-16 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl leading-snug">
          Trusted by Thousands of <br className="hidden sm:block" />
          Happy Customers
        </h2>
        <p className="text-white/70 mt-4 text-sm sm:text-base leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. <br className="hidden sm:block" />
          Lorem Ipsum is simply dummy.
        </p>
      </div>

      <Swiper
        spaceBetween={24}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        pagination={{
          el: ".swiper-pagination-left",
          clickable: true,
          bulletClass: "swiper-pagination-bullet !w-3 !h-3 bg-gray-300 rounded-full transition-all duration-300 mx-1",
          bulletActiveClass: "swiper-pagination-bullet-active !bg-amber-500 scale-125",
        }}
        navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop
        modules={[Pagination, Navigation, Autoplay]}
        className="max-w-7xl mx-auto"
      >
        {customerReviews.map((review, i) => (
          <SwiperSlide key={i}>{({ isNext }) => <ReviewCard review={review} featured={isNext} />}</SwiperSlide>
        ))}
      </Swiper>

      <SliderControls />
    </section>
  );
};

export default ReviewsSection;
