import {Star} from "lucide-react";
import {cnBase} from "tailwind-variants";

interface RatingProps {
  rating: number;
  count: number;
}

export const Rating = ({rating, count}: RatingProps) => {
  return (
    <div className="flex items-center gap-1 text-sm">
      {Array.from({length: 5}, (_, i) => (
        <Star
          key={i}
          className={cnBase(i < Math.round(rating) ? "text-yellow-400" : "text-gray-300")}
          fill="currentColor"
        />
      ))}
      ({rating}) {count} reviews
    </div>
  );
};
