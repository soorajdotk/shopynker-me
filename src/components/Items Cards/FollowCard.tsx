import { Biohazard } from 'lucide-react';
import { useState } from 'react';

function FollowCard() {
  const [isFollow, setFollow] = useState<boolean>(false);
  return (
    <div className="flex items-center gap-2 rounded-md px-3 pt-3">
        <div className="flex justify-center items-center text-[var(--color-text-primary)] rounded-md w-15 h-13 bg-blue-800">
            <Biohazard/>
        </div>
        <div className="flex font-medium justify-between w-full">
          <div className="flex flex-col">
            <span className="font-semibold">myG Shop</span>
            <span className="text-[#7C7C7C] text-sm">@myGshowroom.com</span>
          </div>
          <button onClick={()=>setFollow(!isFollow)} className="bg-[#F4F4F5] px-5  rounded-full">{isFollow ? "Following" : "Follow"}</button>
        </div>
      </div>
  )
}

export default FollowCard