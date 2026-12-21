import { MapPinIcon, PhoneCallIcon } from "lucide-react";
import SocialLinks from "./SocialLinks";

const ContactDetails = () => {
  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-10 mt-8 sm:mt-16 px-2 sm:px-0 text-center relative z-10 mb-8 sm:mb-16">
      <SocialLinks />

      <div className="flex flex-col items-center sm:flex-row sm:justify-center gap-1 sm:gap-4 border-x border-white px-1 sm:px-4">
        <PhoneCallIcon className="w-5 h-5 sm:w-9 sm:h-9 text-white" />
        <span className="text-white text-xs sm:text-xl font-medium">+1 234 567 890</span>
      </div>

      <div className="flex flex-col items-center sm:flex-row sm:justify-start gap-1 sm:gap-4 px-1 sm:px-0">
        <MapPinIcon className="w-5 h-5 sm:w-9 sm:h-9 text-white" />
        <span className="text-white text-xs sm:text-xl font-medium max-w-[80px] sm:max-w-sm text-center sm:text-left leading-tight">
          But also the leap into electronic typesetting
        </span>
      </div>
    </div>
  );
};

export default ContactDetails;
