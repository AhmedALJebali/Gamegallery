"use client";

import { trendingGames } from "@/data/trendingGames";
import CoverflowCarousel from "../components/ui/CoverflowCarousel";
import SeeAllButton from "../components/ui/SeeAllButton";
import TrendingCard from "./TrendingCard";

const TrendingSection = () => {
  return (
    <section className="w-full px-4 md:px-10 xl:px-20 mt-10 md:mt-34 mb-20">
      <div className="flex flex-col sm:flex-row w-full justify-between items-center text-white gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-center sm:text-left">Currently Trending Games</h1>
        <SeeAllButton className="text-lg sm:text-xl py-2 sm:py-3 duration-200" />
      </div>

      <div className="mt-10">
        <CoverflowCarousel
          items={trendingGames}
          getKey={(game) => game.title}
          renderItem={(game) => <TrendingCard game={game} />}
        />
      </div>
    </section>
  );
};

export default TrendingSection;
