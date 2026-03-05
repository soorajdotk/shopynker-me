import {
  shopSettingsNav1,
  shopSettingsNav2,
} from "@/constants/settingsNavItems";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SettingNavigator from "@/components/ShopSettings/SettingNavigator";
import { useAuth } from "@/context/AuthContext";

const ShopSettings = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <div className="px-10 max-md:px-4 bg-[#F9FAFB] min-h-screen flex flex-col gap-10">
      <div className="flex flex-col gap-2 pt-5">
        <ArrowLeft
          className="cursor-pointer"
          onClick={() => navigate("/shop")}
        />
        <h2 className="text-xl font-semibold">Settings</h2>
      </div>

      {/* GENERAL */}
      <div className="flex flex-col gap-5">
        <h3 className="font-semibold">GENERAL</h3>
        <div className="flex flex-col gap-2">
          {shopSettingsNav1.map((item) => {
            const isLogout = item.name === "Logout";

            return (
              <SettingNavigator
                key={item.name}
                icon={item.icon}
                title={item.name}
                path={isLogout ? undefined : item.href}
                onClick={isLogout ? logout : undefined}
              />
            );
          })}
        </div>
      </div>

      {/* FEEDBACK */}
      <div className="flex flex-col gap-5">
        <h3 className="font-semibold">FEEDBACK</h3>
        <div className="flex flex-col gap-2">
          {shopSettingsNav2.map((item) => (
            <SettingNavigator
              key={item.name}
              icon={item.icon}
              title={item.name}
              path={item.href}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopSettings;
