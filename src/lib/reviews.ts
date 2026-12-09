export type Review = {
  author: string;
  rating: number;
  body: string;
};

export const reviews: Review[] = [
  {
    author: "Elena R.",
    rating: 5,
    body:
      "Booked a deep clean before we moved into Covered Bridge. Kitchen and baths looked brand new, and they finished right on the window they quoted.",
  },
  {
    author: "Marcus W.",
    rating: 5,
    body:
      "Our downtown Haines City office stays tidy every week. The crew is quiet, consistent, and easy to reschedule around holidays.",
  },
  {
    author: "Priya S.",
    rating: 5,
    body:
      "Post-construction dust after our remodel was everywhere. They cleared it in one day and the floors finally looked finished.",
  },
];

const averageRating =
  reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

export const aggregateRating = {
  ratingValue: Number.isFinite(averageRating)
    ? String(Math.round(averageRating * 10) / 10)
    : "0",
  reviewCount: String(reviews.length),
  bestRating: 5,
  worstRating: 1,
};
