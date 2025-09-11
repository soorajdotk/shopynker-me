import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";


const EditProfile = () => {

  const Navigate = useNavigate(); 
  return (
    <section className="px-5 py-5 overflow-hidden flex flex-col gap-5 w-full h-screen">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft onClick={ ()=> Navigate('/profile') } className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" />

        <h2 className="text-xl font-semibold">Edit Profile</h2>
      </div>

      <div className="flex justify-center items-center w-full">
        <div className="h-25 w-25 bg-blue-700 rounded-full ">
        
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm">First Name</span>
          <input type="text" className="bg-[#F9F9F9] h-10 p-3" required/>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm">Last Name</span>
          <input type="text" className="bg-[#F9F9F9] h-10 p-3" required/>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm">Mobile Number</span>
          <input type="text" className="bg-[#F9F9F9] h-10 p-3" required/>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm">Email Address</span>
          <input type="text" className="bg-[#F9F9F9] h-10 p-3" required/>
        </div>

      </div>

      <div className="px-3 absolute bottom-0 left-0 w-screen pb-5">
        <button className="bg-black text-white p-3 rounded-3xl w-full hover:bg-[#000000e1]">
          Save
        </button>
      </div>
      
    </section>
  );
};

export default EditProfile;
