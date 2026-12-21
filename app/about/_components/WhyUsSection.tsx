"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { testimonials } from "@/data/testimonials";
import TestimonialCard from "./TestimonialCard";

const WhyUsSection = () => {
  return (
    <section className="w-[95%] md:w-[80%]  mx-auto text-white mb-10">
      <span className="w-full font-bold text-3xl">Why work with us</span>
      <Swiper
        spaceBetween={30}
        loop
        breakpoints={{
          0: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="mt-10"
      >
        {testimonials.map((testimonial, i) => (
          <SwiperSlide key={i}>
            <TestimonialCard testimonial={testimonial} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default WhyUsSection;
