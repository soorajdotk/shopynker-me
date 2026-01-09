import { Star } from "lucide-react";

type ProsType = {
  name: string;
  review: string;
  img: string;
  rating: number;
};

function ReviewItemCard({ name, review, img, rating }: ProsType) {
  return (
    <div className="bg-[#F4F4F5] p-3 flex gap-3 rounded-xl">
      <img src={img} alt="Profile Image" className="h-10 rounded-full w-10" />
      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          <span className="font-semibold text-md">{name}</span>
          <div className="flex gap-1 items-center">
            <span className="font-medium text-md">{rating}</span>
            <Star size={20} className="fill-[#F1C644] stroke-amber-400" />
          </div>
        </div>

        <span className="text-[12px] font-semibold">{review}</span>
      </div>
    </div>
  );
}

export default ReviewItemCard;
