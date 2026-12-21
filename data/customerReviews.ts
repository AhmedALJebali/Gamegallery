import type { CustomerReview } from "@/types";

const text =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.";

const review = (portrait: number): CustomerReview => ({
  name: "Vizeh Robert",
  location: "Warsaw, Poland",
  rating: "4.5",
  img: `https://randomuser.me/api/portraits/men/${portrait}.jpg`,
  text,
});

export const customerReviews: CustomerReview[] = [10, 1, 3, 2, 5, 2, 5].map(review);
