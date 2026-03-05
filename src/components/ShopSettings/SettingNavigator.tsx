import { Link } from "react-router-dom";
import { ChevronRight, type LucideIcon } from "lucide-react";

interface SettingNavigatorProps {
  icon: LucideIcon;
  title: string;
  path?: string;
  onClick?: () => void;
}

const SettingNavigator = ({
  path,
  title,
  icon: Icon,
  onClick,
}: SettingNavigatorProps) => {
  const commonClasses =
    "flex justify-between items-center hover:bg-gray-200 py-2 px-3 rounded-lg active:bg-gray-300 w-full";

  // Action item (e.g. Logout)
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={commonClasses}>
        <div className="flex gap-2 items-center">
          <Icon className="w-6" strokeWidth={1.6} />
          <span className="text-[#323232] text-sm">{title}</span>
        </div>
        <ChevronRight />
      </button>
    );
  }

  // Navigation item (guarded)
  if (!path) return null;

  return (
    <Link to={path} className={commonClasses}>
      <div className="flex gap-2 items-center">
        <Icon className="w-6" strokeWidth={1.6} />
        <span className="text-[#323232] text-sm">{title}</span>
      </div>
      <ChevronRight />
    </Link>
  );
};

export default SettingNavigator;
