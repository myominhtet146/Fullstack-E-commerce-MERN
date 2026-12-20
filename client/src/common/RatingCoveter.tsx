import { Star } from "lucide-react";

interface RatingCoveterProps {
  count: number;
}

function RatingCoveter({ count }: RatingCoveterProps) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count > 5 ? 5 : count}).map((_,i) => (
        <Star size={13} className="fill-amber-400 text-amber-400 mb-2" key={i}/>
      ))}
    </div>
  );
}

export default RatingCoveter;
