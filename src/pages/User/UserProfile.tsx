import { gudie_img } from "@/constants/ImageExport";
import { accountSettings, profileExtra } from "@/constants/profileExtra";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

const UserProfile = () => {
  return (
    <section className="px-10 max-md:px-4 max-sm:px-2 overflow-hidden flex flex-col gap-5 w-full">
      <div className="flex items-center gap-2 py-4 justify-center relative w-full">
        <ChevronLeft className="absolute left-0 p-2 size-8 rounded-full bg-[#F9F9F9]" />
        <h2 className="text-xl font-semibold">Profile</h2>
      </div>

      <div className="flex items-center gap-2 bg-[#F9F9F9] rounded-md p-5">
        <img src={gudie_img} alt="" className="rounded-full size-10" />
        <div className="flex flex-col font-medium">
          <span>User Name</span>
          <span className="text-[#7C7C7C] text-sm">username@gmail.com</span>
        </div>
      </div>

      <div className="grid max-sm:grid-cols-2 gap-2">
        {profileExtra.map((item) => (
          <Link
            to={item.to}
            className="flex items-center gap-2 bg-[#F9F9F9] rounded-lg p-5 cursor-pointer"
          >
            <item.icon className="size-4" />
            <span className="text-sm text-nowrap">{item.name}</span>
          </Link>
        ))}
      </div>

      <div className="bg-[#F9F9F9] rounded-md p-3">
        <h4 className="py-2 text-lg font-semibold">Account Settings</h4>

        <div className="flex flex-col gap-2">
          {accountSettings.map((item) => (
            <Link
              to={item.to}
              className="flex items-center gap-2 w-fit cursor-pointer"
            >
              <item.icon className="size-4" />
              <span className="text-sm text-nowrap">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserProfile;
