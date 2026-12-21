"use client";

import { projects } from "@/data/projects";
import { useImageSizes } from "@/hooks/useImageSizes";
import SeeAllButton from "../components/ui/SeeAllButton";
import ProjectTile from "./ProjectTile";

const photos = projects.map((p) => p.photo);

const ProjectsSection = () => {
  const sizes = useImageSizes(photos);

  return (
    <section className="w-full max-w-7xl mx-auto md:px-4 flex flex-col items-center">
      <div className="w-full max-w-4xl text-center mb-10">
        <h2 className="text-3xl font-semibold text-white">Our Recent Projects</h2>
        <p className="text-white/70 mt-4">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {projects.map((project, i) => (
          <ProjectTile key={project.photo} project={project} size={sizes[i]} />
        ))}
      </div>

      <SeeAllButton className="text-base sm:text-lg py-3 duration-150 my-10 text-white" />
    </section>
  );
};

export default ProjectsSection;
