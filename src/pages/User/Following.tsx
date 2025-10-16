import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import FollowCard from "../../components/Items Cards/FollowCard";
import { useQuery } from "@tanstack/react-query";
import FollowingCardSkeleton from "@/components/Skeleton/FollowingCardSkeleton";
import { getFollowing } from "@/services/public/public_api";

type ItemsType = {
  publicId: string;
  name: string;
  username: string;
  profileImage: string | null;
};

const Following = () => {
  const Navigate = useNavigate();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["following"],
    queryFn: getFollowing
  });

  if (isError) return <p>Error: ${error.message}</p>;

  return (
    <section className="p-5 overflow-hidden flex flex-col gap-5 h-screen w-full">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft
          onClick={() => Navigate("/profile")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]"
        />
        <h2 className="text-xl font-semibold">Following</h2>
      </div>

      <div className="h-screen overflow-scroll">
        {isLoading ? (
          <div className="flex flex-col gap-2">
            <FollowingCardSkeleton />
            <FollowingCardSkeleton />
            <FollowingCardSkeleton />
            <FollowingCardSkeleton />
            <FollowingCardSkeleton />
            <FollowingCardSkeleton />
            <FollowingCardSkeleton />
            <FollowingCardSkeleton />
          </div>
        ) : data && data.length > 0 ? (
          <div className="flex flex-col gap-2">
            {data.map((item: ItemsType, index: number) => (
              <FollowCard key={index} data={item} />
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center h-full">
            <p className="text-gray-500">No followers</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Following;
