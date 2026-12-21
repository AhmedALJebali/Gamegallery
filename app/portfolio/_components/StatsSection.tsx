"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Breadcrumb from "@/app/components/ui/Breadcrumb";
import { stats } from "@/data/stats";
import StatCard from "./StatCard";

const StatsSection = () => {
  return (
    <section className="text-white py-14 px-4 sm:px-6 md:px-10 lg:px-16 flex flex-col items-center">
      <div className="mb-6">
        <Breadcrumb title="Portfolio" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 leading-snug">
        Lorem Ipsum is simply dummy text of the printing and.
      </h2>
      <p className="text-sm sm:text-base text-center text-gray-400 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      </p>

      <Swiper
        breakpoints={{
          0: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
        }}
        className="w-full max-w-6xl"
      >
        {stats.map((stat) => (
          <SwiperSlide key={stat.label}>
            {({ isActive, isNext }) => <StatCard stat={stat} highlighted={isActive} highlightedFromSm={isNext} />}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default StatsSection;
