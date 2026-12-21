import Link from "next/link";
import { navLinks } from "@/data/navLinks";

interface Props {
  open: boolean;
  pathname: string;
  onNavigate: () => void;
}

const MobileMenu = ({ open, pathname, onNavigate }: Props) => {
  return (
    <div
      className={`fixed top-0 left-0 w-full h-full bg-black/80 backdrop-blur-sm transition-transform duration-300 md:hidden z-40 ${
        open ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex flex-col justify-center items-center h-full gap-8">
        {navLinks.map(({ link, label }) => (
          <Link
            key={link}
            href={link}
            onClick={onNavigate}
            className={`text-2xl font-semibold transition-all duration-200 ${
              link === pathname ? "text-amber-500" : "text-white"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileMenu;
