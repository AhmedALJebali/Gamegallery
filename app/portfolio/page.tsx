import { featuredGames } from "@/data/featuredGames";
import FeaturedGameCard from "./_components/FeaturedGameCard";
import ReviewsSection from "./_components/ReviewsSection";
import StatsSection from "./_components/StatsSection";

export const metadata = { title: "Portfolio | GameGallery" };

export default function PortfolioPage() {
  return (
    <main>
      <StatsSection />
      {featuredGames.map((game) => (
        <FeaturedGameCard key={game.title} game={game} />
      ))}
      <ReviewsSection />
    </main>
  );
}
