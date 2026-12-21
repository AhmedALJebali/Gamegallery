import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import SocialCircle from "./SocialCircle";

const aboutLinks = ["Zeux", "Portfolio", "Careers", "Contact us"];

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-14 ">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-3 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-xl font-bold mb-4">LOGO</h2>
          <p className="text-sm text-white/80 mb-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <p className="text-sm text-white/60">@Logo</p>
        </div>

        <div className="md:px-16">
          <h3 className="text-md font-semibold mb-4">About us</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {aboutLinks.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-md font-semibold mb-4">Contact us</h3>
          <p className="text-sm text-white/80 mb-2">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <p className="text-sm text-white/80">+908 89097 890</p>
        </div>

        <div className="col-span-3 md:col-span-1   flex items-end gap-12 md:gap-4 mt-2 md:mt-0 justify-center">
          <SocialCircle icon={<Facebook size={16} />} />
          <SocialCircle icon={<Instagram size={16} />} />
          <SocialCircle icon={<Twitter size={16} />} />
          <SocialCircle icon={<Linkedin size={16} />} />
        </div>
      </div>

      <div className="border-t border-white/20 mt-8 py-6 text-center text-sm text-white/60">
        Copyright © {new Date().getFullYear()} Lorem All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
