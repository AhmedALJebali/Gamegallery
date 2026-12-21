"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "../../ui/ThemeToggle";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";

const NavBar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50">
      <nav className="w-[95%] mx-auto py-6 text-white flex items-center justify-between">
        <span className="text-3xl font-black">Logo</span>
        <DesktopNav pathname={pathname} />
        <div className="flex items-center gap-4 md:hidden z-[60]">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      <MobileMenu open={menuOpen} pathname={pathname} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
};

export default NavBar;
