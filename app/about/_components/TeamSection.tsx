"use client";

import CoverflowCarousel from "@/app/components/ui/CoverflowCarousel";
import { teamMembers } from "@/data/team";
import TeamCard from "./TeamCard";

const TeamSection = () => {
  return (
    <section className="w-[95%] md:w-[80%]  mx-auto text-white">
      <span className="w-full font-bold text-3xl">Our Team</span>
      <CoverflowCarousel
        items={teamMembers}
        getKey={(member) => member.name}
        renderItem={(member) => <TeamCard member={member} />}
        className="mt-10"
      />
    </section>
  );
};

export default TeamSection;
