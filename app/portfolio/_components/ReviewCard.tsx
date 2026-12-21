import type { CustomerReview } from "@/types";

const ReviewCard = ({ review, featured }: { review: CustomerReview; featured: boolean }) => {
  return (
    <div
      className={`rounded-xl p-5 sm:p-6 h-full transition-all duration-300 ${
        featured
          ? "border-2 border-amber-600 bg-[#18120E]"
          : "border sm:border-white bg-[#18120E] border-amber-600 sm:bg-transparent"
      }`}
    >
      <div className="flex items-center mb-3">
        <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
        <div className="flex-1">
          <div className="font-bold text-sm sm:text-base">{review.name}</div>
          <div className="text-white/70 text-xs sm:text-sm">{review.location}</div>
        </div>
        <div className="ml-auto flex items-center text-sm sm:text-base">
          <span className="font-medium mr-1">{review.rating}</span>
          <span className="text-orange-400 text-lg">★</span>
        </div>
      </div>
      <div className="text-white/70 text-sm sm:text-base leading-relaxed">{review.text}</div>
    </div>
  );
};

export default ReviewCard;
