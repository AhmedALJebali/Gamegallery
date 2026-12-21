"use client";

import type { ReactNode } from "react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";

interface Props<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  className?: string;
}

const CoverflowCarousel = <T,>({ items, getKey, renderItem, className }: Props<T>) => {
  const loopItems = [...items, ...items];

  return (
    <Swiper
      modules={[EffectCoverflow, Autoplay]}
      effect="coverflow"
      grabCursor
      centeredSlides
      coverflowEffect={{ rotate: 30, stretch: 0, depth: 100, modifier: 1, slideShadows: false }}
      spaceBetween={30}
      loop
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      breakpoints={{
        0: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
      className={className}
    >
      {loopItems.map((item, i) => (
        <SwiperSlide key={getKey(item) + i}>{renderItem(item)}</SwiperSlide>
      ))}
    </Swiper>
  );
};

export default CoverflowCarousel;
