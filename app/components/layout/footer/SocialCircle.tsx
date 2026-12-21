import type { ReactNode } from "react";

const SocialCircle = ({ icon }: { icon: ReactNode }) => (
  <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition">
    {icon}
  </div>
);

export default SocialCircle;
