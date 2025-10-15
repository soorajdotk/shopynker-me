import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "../ui/collapsible";
import {
  Sidebar,
  SidebarGroup,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarMenuSub,
  SidebarMenuButton,
  SidebarMenuSubItem,
  SidebarGroupContent,
} from "../ui/sidebar";
import MenuItems from "./MenuItems";
import { useAuth } from "@/context/AuthContext";
import CollapsibleTitle from "./CollapsibleTitle";
import { House, LogOut, Settings } from "lucide-react";
import { shopName_icon } from "@/constants/IconExport";
import { collapsibleItems } from "@/constants/adminNavItems";

const AdminNavbar = () => {
  const { logout } = useAuth();
  return (
    <Sidebar className="border-white">
      {/* Header */}
      <SidebarHeader className="bg-white">
        <img src={shopName_icon} alt="shop icon" className="w-48" />
      </SidebarHeader>

      {/* Main Content */}
      <SidebarContent className="bg-white">
        {/* Dashboard Item */}
        <SidebarGroup>
          <SidebarGroupContent>
            <MenuItems
              items={[{ title: "Dashboard", url: "/admin", icon: House }]}
            />
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Dynamic collapsibles */}
        {collapsibleItems.map((section) => (
          <Collapsible key={section.title} className="">
            {/* <SidebarMenuItem className=""> */}
            <SidebarMenuButton asChild>
              <CollapsibleTrigger asChild>
                <div className="flex">
                  <CollapsibleTitle
                    items={[{ title: section.title, icon: section.icon }]}
                  />
                </div>
              </CollapsibleTrigger>
            </SidebarMenuButton>
            <SidebarMenuSub>
              <SidebarMenuSubItem>
                <CollapsibleContent>
                  <MenuItems items={section.items} />
                </CollapsibleContent>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
            {/* </SidebarMenuItem> */}
          </Collapsible>
        ))}
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="bg-white">
        <MenuItems
          items={[
            { title: "Settings", url: "/admin/settings", icon: Settings },
          ]}
        />
        <div
          className="cursor-pointer text-black flex items-center gap-2 px-3 py-3 rounded-md hover:bg-[#f9f9f9]"
          onClick={() => logout()}
        >
          <LogOut className="w-5 text-sm" />
          <span>Logout</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminNavbar;
