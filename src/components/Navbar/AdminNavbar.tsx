import { Home, Menu } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
} from "../ui/sidebar";
import MenuItems from "./MenuItems";

const AdminNavbar = () => {
  return (
    <Sidebar className="border-white">
      <SidebarHeader className="bg-white">Header</SidebarHeader>

      <SidebarContent className="bg-white">
        <SidebarGroup>
          <SidebarGroupContent>
            <MenuItems items={[{ title: "Home", url: "/", icon: Home }]} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-white">Footer</SidebarFooter>
    </Sidebar>
  );
};

export default AdminNavbar;
