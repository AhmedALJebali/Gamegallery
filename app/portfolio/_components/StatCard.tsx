import type { Stat } from "@/types";

interface Props {
  stat: Stat;
  highlighted: boolean;
  highlightedFromSm: boolean;
}

const StatCard = ({ stat, highlighted, highlightedFromSm }: Props) => {
  const Icon = stat.icon;
  return (
    <div className="py-4 h-full">
      <div
        className={`p-4 sm:p-6 flex flex-col items-center text-center bg-white/20  h-full transition-all duration-300 ${
          highlighted ? "border-r border-amber-500 shadow-md" : ""
        } ${highlightedFromSm ? "sm:border-r border-amber-500 shadow-md" : ""}`}
      >
        <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500 mb-2 sm:mb-3" />
        <p className="text-base sm:text-xl font-bold">{stat.number}</p>
        <span className="text-xs sm:text-sm text-gray-300">{stat.label}</span>
      </div>
    </div>
  );
};

export default StatCard;
