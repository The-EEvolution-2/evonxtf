"use client";

import { REVIEWS_DATA } from "../data/reviewsData";
import { ReviewCard } from "./ReviewCard";

export function ReviewsSection() {
  const marqueeReviews = [...REVIEWS_DATA, ...REVIEWS_DATA];

  return (
    <section id="reviews" className="relative z-20 w-full mb-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
            Student &amp; Engineer Voices
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Backed by Thousands of Engineers
          </h2>
        </div>
        <p className="text-sm text-zinc-400 mt-2 md:mt-0 max-w-md">
          Discover how EEvolution empowers university toppers, GATE achievers, and hardware researchers across premier institutes.
        </p>
      </div>

      {/* Infinite Horizontal Scrolling Track with gradient fade edges */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left & Right Edge Shadows for smooth gradient fade into black background */}
        <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-36 bg-gradient-to-r from-[#09090b] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-36 bg-gradient-to-l from-[#09090b] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex gap-8 items-stretch">
          {marqueeReviews.map((review, idx) => (
            <ReviewCard key={`${review.id}-${idx}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
