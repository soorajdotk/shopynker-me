import { Link } from "react-router-dom";
import { ChevronRight, type LucideIcon } from "lucide-react";

interface SettingNavigatorProps {
  icon: LucideIcon;
  title: string;
  path: string;
}

const SettingNavigator = ({
  path,
  title,
  icon: Icon,
}: SettingNavigatorProps) => {
  return (
    <Link
      to={path}
      className="flex justify-between items-center hover:bg-gray-200 py-2 px-3 rounded-lg active:bg-gray-300"
    >
      <div className="flex gap-2 items-center">
        <Icon className="w-6" strokeWidth={1.6} />
        <span className="text-[#323232] text-sm">{title}</span>
      </div>

      <ChevronRight />
    </Link>
  );
};

export default SettingNavigator;
