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
    <Sidebar>
      <SidebarHeader>Header</SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <MenuItems items={[{ title: "Home", url: "/", icon: Home }]} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>Footer</SidebarFooter>
    </Sidebar>
  );
};

export default AdminNavbar;
