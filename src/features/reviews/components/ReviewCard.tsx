"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import { Review } from "../data/reviewsData";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="w-[360px] sm:w-[440px] md:w-[480px] shrink-0 p-7 sm:p-8 rounded-2xl liquid-glass flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-purple-400 text-purple-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.6)]"
              />
            ))}
          </div>
          <span className="text-xs font-mono text-purple-300">
            {review.badge}
          </span>
        </div>

        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 italic">
          &ldquo;{review.comment}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-purple-500/20">
        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-purple-400/30 shrink-0 shadow-[0_0_12px_rgba(168,85,247,0.25)]">
          <Image
            src={review.avatar}
            alt={review.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-purple-300 transition-colors">
            {review.name}
          </h4>
          <p className="text-xs text-purple-400 font-medium">{review.role}</p>
          <p className="text-[11px] text-zinc-400">{review.college}</p>
        </div>
      </div>
    </div>
  );
}
