import { ChevronLeft } from "lucide-react";
import { useNavigate } from 'react-router-dom'
import FollowCard from "../../components/Items Cards/FollowCard";

const Following = () => {

  const Navigate = useNavigate()
  return (
    <section className="px-3 pt-5 overflow-hidden flex flex-col gap-5 w-full pb-20">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft onClick={ ()=> Navigate('/profile') } className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" />
        <h2 className="text-xl font-semibold">Following</h2>
      </div>

      <FollowCard/>
      <FollowCard/>
      <FollowCard/>
      <FollowCard/>
      
    </section>
  );
};

export default Following;
