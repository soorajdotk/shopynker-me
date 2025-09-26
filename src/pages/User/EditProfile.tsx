import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import apiClient from "@/lib/apiClient";
import { useMutation } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const navigate = useNavigate(); 
  const { user } = useAuth();

  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [mobile, setMobile] = useState(user?.phone || "");
  const [email, setEmail] = useState(user?.email || "");

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: any }) => {
      const res = await apiClient.put(`/users/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      alert("Profile updated successfully!");
      navigate("/profile");
    },
    onError: (error) => {
      console.error(error);
      alert("Something went wrong!");
    },
  });

  const handleClick = () => {
    updateMutation.mutate({
      id: user.publicId,
      data: { firstName, lastName, mobile, email },
    });
  };

  return (
    <section className="px-5 py-5 overflow-hidden flex flex-col gap-5 w-full h-screen">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft 
          onClick={() => navigate("/profile")} 
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" 
        />
        <h2 className="text-xl font-semibold">Edit Profile</h2>
      </div>

      <div className="flex justify-center items-center w-full">
        <div className="h-25 w-25 bg-blue-700 rounded-full"></div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm">First Name</span>
          <input 
            type="text" 
            className="bg-[#F9F9F9] h-10 p-3 rounded-md" 
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required 
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm">Last Name</span>
          <input 
            type="text" 
            className="bg-[#F9F9F9] h-10 p-3 rounded-md" 
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required 
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm">Mobile Number</span>
          <input 
            type="text" 
            className="bg-[#F9F9F9] h-10 p-3 rounded-md" 
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required 
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm">Email Address</span>
          <input 
            type="email" 
            className="bg-[#F9F9F9] h-10 p-3 rounded-md" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
      </div>

      <div className="px-3 absolute bottom-0 left-0 w-screen pb-5">
        <button 
          onClick={handleClick}
          disabled={updateMutation.isPending}
          className="bg-black text-white p-3 rounded-3xl w-full hover:bg-[#000000e1]"
        >
          {updateMutation.isPending ? "Saving..." : "Save"}
        </button>
      </div>
    </section>
  );
};

export default EditProfile;
