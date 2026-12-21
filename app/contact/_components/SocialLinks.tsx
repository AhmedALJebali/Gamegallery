import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const socials = [
  { label: "Facebook", Icon: FaFacebookF },
  { label: "Instagram", Icon: FaInstagram },
  { label: "Twitter", Icon: FaTwitter },
  { label: "LinkedIn", Icon: FaLinkedinIn },
];

const SocialLinks = () => {
  return (
    <div>
      <h2 className="text-white text-xs sm:text-2xl font-semibold mb-2 sm:mb-5 text-center sm:text-left">Follow Us</h2>
      <div className="flex justify-center sm:justify-start gap-2 sm:gap-5">
        {socials.map(({ label, Icon }) => (
          <a
            key={label}
            href="#"
            aria-label={label}
            className="bg-black text-white p-1.5 sm:p-3 rounded-full hover:bg-gray-800 text-xs sm:text-lg"
          >
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialLinks;
