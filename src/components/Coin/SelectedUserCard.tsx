import { User, X } from "lucide-react";
import React from "react";

interface SelectedUserCardProps {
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
  onClear: () => void;
}

const SelectedUserCard: React.FC<SelectedUserCardProps> = ({
  user,
  onClear,
}) => {
  return (
    <div
      key={user.publicId}
      className="bg-[#F2F2F2] hover:bg-blue-50 cursor-pointer py-3 px-3 rounded-md  transition-colors flex items-center gap-2 duration-200 hover:border-blue-300 justify-between"
    >
      <div className="flex gap-2">
        <User />
        <span className="font-medium text-gray-900">{user.username}</span>
      </div>
      <button
        type="button"
        onClick={onClear}
        className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
        title="Clear selection"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

export default SelectedUserCard;
