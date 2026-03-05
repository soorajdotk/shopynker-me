import { Edit, Trash2, Biohazard, Star } from "lucide-react";

type ProsType = {
  name: string;
  review: string;
  profileImg?: string;
  starRating?: number;
  images?: string[];
  isOwner?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

function ReviewItemCard({ name, review, profileImg, starRating, images, isOwner, onEdit, onDelete }: ProsType) {
  return (
    <div className='bg-[#F4F4F5] p-3 flex flex-col gap-2 rounded-xl'>
      <div className="flex gap-3 items-start justify-between">
        <div className="flex gap-3 min-w-0">
          {profileImg ? (
            <img src={profileImg} className='h-10 rounded-full w-10 object-cover shrink-0' />
          ) : (
            <div className='h-10 rounded-full w-10 bg-blue-600 shrink-0 flex items-center justify-center text-white'>
              <Biohazard size={20} />
            </div>
          )}
          <div className='flex flex-col min-w-0'>
            <span className='font-semibold text-md truncate'>{name}</span>
            {starRating !== undefined && (
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={`${i < starRating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                      }`}
                  />
                ))}
              </div>
            )}
            <span className='text-[12px]'>{review}</span>
          </div>
        </div>
        {isOwner && (
          <div className="flex gap-2 text-gray-400">
            <button onClick={onEdit} className="hover:text-blue-500 transition-colors">
              <Edit size={16} />
            </button>
            <button onClick={onDelete} className="hover:text-red-500 transition-colors">
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
      {images && images.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mt-2">
          {images.map((img, idx) => (
            <img key={idx} src={img} alt="Review attachment" className="w-full h-20 object-cover rounded-lg" />
          ))}
        </div>
      )}
    </div>
  )
}

export default ReviewItemCard