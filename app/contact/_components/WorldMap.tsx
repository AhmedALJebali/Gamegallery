import Image from "next/image";
import { mapDots } from "@/data/mapDots";

const WorldMap = () => {
  return (
    <div className="relative w-full max-w-7xl mx-auto aspect-[2/1]">
      <Image src="/ui/world-map.svg" alt="World map" fill className="object-contain" />
      {mapDots.map((dot, i) => (
        <div
          key={i}
          className="absolute flex items-center justify-center rounded-full border-2 border-[red] bg-white -translate-x-1/2 -translate-y-1/2"
          style={{ top: dot.top, left: dot.left, width: dot.size, height: dot.size }}
        >
          <div className="rounded-full bg-[red]" style={{ width: dot.size / 3, height: dot.size / 3 }} />
        </div>
      ))}
    </div>
  );
};

export default WorldMap;
