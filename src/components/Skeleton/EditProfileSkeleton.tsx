import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EditProfileSkeleton = () => {
    const navigate = useNavigate();
  return (
    <section className="p-5 overflow-hidden flex flex-col gap-5 w-full h-screen">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft
          onClick={() => navigate("/profile")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]"
        />
        <h2 className="text-xl font-semibold">Edit Profile</h2>
      </div>

      {/* Form fields */}
      <div className="flex flex-col items-center gap-3 py-2 px-4 max-sm:px-2 w-full">
        {/* Avatar placeholder */}
        <div className="flex justify-center items-center w-full">
          <Skeleton className="h-24 w-24 rounded-full bg-[#E5E5E5]" />
        </div>

        {/* Input placeholders */}
        <Skeleton className="h-12 w-full rounded-2xl bg-[#E5E5E5]" />
        <Skeleton className="h-12 w-full rounded-2xl bg-[#E5E5E5]" />
        <Skeleton className="h-12 w-full rounded-2xl bg-[#E5E5E5]" />
        <Skeleton className="h-12 w-full rounded-2xl bg-[#E5E5E5]" />
        <Skeleton className="h-12 w-full rounded-2xl bg-[#E5E5E5]" />

        {/* Save button placeholder */}
        <div className="px-5 absolute bottom-0 left-0 w-screen pb-5">
          <Skeleton className="h-12 w-full rounded-3xl bg-[#E5E5E5]" />
        </div>
      </div>
    </section>
  );
};

export default EditProfileSkeleton;
