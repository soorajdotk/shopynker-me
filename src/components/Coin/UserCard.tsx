import { User } from "lucide-react";
import React from "react";

interface UserCardProps {
  user: {
  id: number;
  publicId: string;
  firstName: string;
  lastName: string | null;
  username: string;
  createdBy: number | null;
  phone: string;
  email: string;
  profileImage: string | null;
  referenceCode: string | null;
  isActive: boolean;
  deletedAt: string | null;
};
  onSelect: (user: {
  id: number;
  publicId: string;
  firstName: string;
  lastName: string | null;
  username: string;
  createdBy: number | null;
  phone: string;
  email: string;
  profileImage: string | null;
  referenceCode: string | null;
  isActive: boolean;
  deletedAt: string | null;
}) => void; 
}


const UserCard: React.FC<UserCardProps> = ({ user, onSelect }) => {
  return (
    <div
      key={user.publicId}
      onClick={() => onSelect(user)}
      className="bg-[#F2F2F2] hover:bg-blue-50 cursor-pointer py-3 px-3 rounded-md  transition-colors flex items-center gap-2 duration-200 hover:border-blue-300"
    >
      <User />
      <span className="font-medium text-gray-900">{user.username}</span>
    </div>
  );
};

export default UserCard;
