"use client";

import { useState } from "react";

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  color: string;
}

export default function StarRating({ rating, onRatingChange, color }: StarRatingProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-1 justify-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onRatingChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="text-3xl transition-transform duration-150 hover:scale-110"
          style={{
            color: star <= (hover || rating) ? color : "#D1D5DB",
          }}
        >
          ★
        </button>
      ))}
      <span className="ml-2 text-sm text-gray-500 font-medium">
        {rating}/5
      </span>
    </div>
  );
}
