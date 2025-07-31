import { User } from "lucide-react";
import React from "react";

interface UserCardProps {
  user: {
    publicId: string;
    firstName: string;
    lastName: string;
    username: string;
  };
  onSelect: (user: any) => void;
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
