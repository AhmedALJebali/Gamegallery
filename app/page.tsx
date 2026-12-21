import GameOfTheWeekSection from "./_components/GameOfTheWeekSection";
import HeroSection from "./_components/HeroSection";
import ProjectsSection from "./_components/ProjectsSection";
import ServicesSection from "./_components/ServicesSection";
import TrendingSection from "./_components/TrendingSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrendingSection />
      <GameOfTheWeekSection />
      <ServicesSection />
      <ProjectsSection />
    </main>
  );
}
