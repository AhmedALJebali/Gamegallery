import AboutHero from "./_components/AboutHero";
import AboutSection from "./_components/AboutSection";
import TeamSection from "./_components/TeamSection";
import WhyUsSection from "./_components/WhyUsSection";

export const metadata = { title: "About Us | GameGallery" };

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <WhyUsSection />
      <AboutSection />
      <TeamSection />
    </main>
  );
}
