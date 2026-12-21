import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Breadcrumb from "@/app/components/ui/Breadcrumb";

const AboutHero = () => {
  return (
    <section className="sm:w-[95%] w-full mx-auto sm:mr-0 text-white flex flex-row items-center gap-6  scale-[0.85] sm:scale-100 transition-all">
      <div className="flex flex-col w-[55%] sm:w-[45%] items-start relative z-10 sm:py-20">
        <Breadcrumb title="About Us" />
        <h1 className="text-md sm:text-4xl lg:text-5xl font-bold leading-snug sm:leading-[3.5rem] mt-6 sm:mt-8">
          Lorem Ipsum is simply dummy text of the printing and.
        </h1>
        <p className="font-light my-3 sm:my-6 text-xs sm:text-base leading-relaxed sm:leading-normal">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
          industry&apos;s standard dummy text ever since the 1500s.
        </p>
        <button className="bg-amber-500 px-4 sm:px-5 py-2 sm:py-3 rounded-3xl text-xs sm:text-lg font-medium mt-2">
          Get in touch <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 inline-block ml-1" />
        </button>
      </div>

      <div className="w-[60%] relative aspect-[4/3]">
        <Image src="/Games/about.jpg" alt="About GameGallery" fill className="object-cover" priority />
      </div>
    </section>
  );
};

export default AboutHero;
