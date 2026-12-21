import Image from "next/image";
import type { ImageSize } from "@/hooks/useImageSizes";
import type { Project } from "@/types";

const ProjectTile = ({ project, size }: { project: Project; size?: ImageSize }) => {
  return (
    <div className="relative">
      <div className="hidden md:block">
        {size ? (
          <Image
            src={project.photo}
            alt={project.title}
            width={size.width}
            height={size.height}
            className="object-contain"
          />
        ) : (
          <div className="w-40 h-40 bg-gray-300 rounded animate-pulse" />
        )}
      </div>

      <div className="scale-[1.1] block md:hidden relative w-[140px] aspect-4/3 rounded-md overflow-hidden">
        {size ? (
          <Image
            src={project.photo}
            alt={project.title}
            fill
            className="object-cover transition-transform hover:scale-105 duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gray-700 animate-pulse rounded-md" />
        )}
      </div>
    </div>
  );
};

export default ProjectTile;
