import { followShop, unFollowShop } from "@/services/public/public_api";
import { useMutation } from "@tanstack/react-query";
import { Biohazard } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type ItemsType = {
  publicId: string;
  name: string;
  username: string;
  profileImage: string | null;
};

type propsType = {
  data: ItemsType;
};

function FollowCard({ data }: propsType) {
  // Follow/Unfollow
  const [isFollow, setFollow] = useState<boolean>(true);
  const Navigate = useNavigate();

  const followMutation = useMutation({
    mutationFn: (shopId: string) => followShop(shopId),
    onSuccess: (data: { message: string }) => {
      setFollow(true);
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const unFollowMutation = useMutation({
    mutationFn: (shopId: string) => unFollowShop(shopId),
    onSuccess: (data: { message: string }) => {
      setFollow(false);
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleFollowUnFollow = () => {
    if (isFollow) {
      unFollowMutation.mutate(data.publicId);
    } else {
      followMutation.mutate(data.publicId);
    }
  };

  return (
    <div
      className="flex items-center justify-between gap-3 rounded-md p-3 w-full"
      onClick={() => Navigate(`/store/${data.publicId}`)}
    >
      {/* Avatar/Icon */}
      <div className="flex justify-center items-center text-white rounded-md w-12 h-12 md:w-16 md:h-16 bg-blue-800 flex-shrink-0">
        <Biohazard />
      </div>

      {/* Name + Username */}
      <div className="flex flex-col flex-1 min-w-0">
        <span className="font-semibold text-lg truncate md:text-xl">{data.name}</span>
        <span className="text-[#7C7C7C] text-sm truncate md:text-lg">{data.username}</span>
      </div>

      {/* Follow Button */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // prevent navigation
          handleFollowUnFollow();
        }}
        className="bg-[#F4F4F5] px-5 py-3 rounded-full text-sm md:text-lg"
      >
        {isFollow ? "Following" : "Follow"}
      </button>
    </div>
  );
}

export default FollowCard;
