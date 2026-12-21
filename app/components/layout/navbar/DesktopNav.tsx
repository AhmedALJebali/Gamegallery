import Link from "next/link";
import { navLinks } from "@/data/navLinks";
import ThemeToggle from "../../ui/ThemeToggle";

const DesktopNav = ({ pathname }: { pathname: string }) => {
  return (
    <ul className="hidden md:flex items-center gap-10">
      {navLinks.map(({ link, label }) => {
        const active = link === pathname;
        const isContact = link === "/contact";
        return (
          <li key={link}>
            <Link
              href={link}
              className={`relative text-lg font-semibold transition-all duration-200 ${active ? "text-amber-500" : ""} ${
                isContact ? "bg-amber-600 px-4 py-2 rounded-md text-white" : ""
              }`}
            >
              {label}
              {!isContact && (
                <div
                  className={`absolute bottom-0 left-0 h-1 bg-amber-500 transition-all duration-300 ${
                    active ? "w-3/4" : "w-0"
                  }`}
                />
              )}
            </Link>
          </li>
        );
      })}
      <ThemeToggle />
    </ul>
  );
};

export default DesktopNav;
